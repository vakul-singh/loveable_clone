// Calculator core logic module
// This script assumes the DOM structure defined in index.html.

// 1. Constants & Helper Functions
const BUTTONS = document.querySelectorAll('.keypad button');

/**
 * Determines if a given key represents an arithmetic operator.
 * @param {string} key
 * @returns {boolean}
 */
function isOperator(key) {
  return ['+', '-', '*', '/'].includes(key);
}

// 2. Calculator State Object
const calcState = {
  currentInput: '',      // string representation of the number being entered
  previousValue: null,   // numeric value stored before an operator is chosen
  operator: null,        // one of '+', '-', '*', '/'
  resetDisplay: false   // flag indicating the display should be cleared on next digit entry
};

// 3. Display Update Function
function updateDisplay(value) {
  const display = document.getElementById('display');
  if (display) {
    display.textContent = value;
  }
}

// 4. Clear Function
function clearCalculator() {
  calcState.currentInput = '';
  calcState.previousValue = null;
  calcState.operator = null;
  calcState.resetDisplay = false;
  updateDisplay('0');
}

// 5. Operation Execution
function compute(a, b, op) {
  const numA = Number(a);
  const numB = Number(b);
  let result;
  switch (op) {
    case '+':
      result = numA + numB;
      break;
    case '-':
      result = numA - numB;
      break;
    case '*':
      result = numA * numB;
      break;
    case '/':
      if (numB === 0) return 'Error';
      result = numA / numB;
      break;
    default:
      return 'Error';
  }
  return Number.isFinite(result) ? result : 'Error';
}

// 6. Button Click Handler
function handleButtonClick(event) {
  const key = event.target.dataset.key;
  if (!key) return;

  // Digits and decimal point
  if (/^[0-9.]$/.test(key)) {
    if (calcState.resetDisplay) {
      // Start fresh after an operator or result
      calcState.currentInput = '';
      calcState.resetDisplay = false;
    }
    // Prevent multiple decimal points
    if (key === '.' && calcState.currentInput.includes('.')) return;
    calcState.currentInput += key;
    updateDisplay(calcState.currentInput || '0');
    return;
  }

  // Clear
  if (key === 'C') {
    clearCalculator();
    return;
  }

  // Operators
  if (isOperator(key)) {
    // If there is already a pending operation, compute it first
    if (calcState.operator && calcState.previousValue !== null && calcState.currentInput !== '') {
      const interim = compute(calcState.previousValue, calcState.currentInput, calcState.operator);
      calcState.previousValue = interim === 'Error' ? null : interim;
      updateDisplay(interim);
    } else {
      calcState.previousValue = calcState.currentInput ? Number(calcState.currentInput) : 0;
    }
    calcState.operator = key;
    calcState.resetDisplay = true;
    return;
  }

  // Equals
  if (key === '=') {
    if (calcState.operator && calcState.previousValue !== null && calcState.currentInput !== '') {
      const result = compute(calcState.previousValue, calcState.currentInput, calcState.operator);
      updateDisplay(result);
      // Prepare state for next input
      calcState.currentInput = result === 'Error' ? '' : String(result);
      calcState.previousValue = null;
      calcState.operator = null;
      calcState.resetDisplay = true;
    }
    return;
  }
}

// 7. Event Listener Registration
BUTTONS.forEach(button => {
  button.addEventListener('click', handleButtonClick);
});

// Expose to window for unit‑testing (optional)
window.calc = {
  BUTTONS,
  isOperator,
  calcState,
  updateDisplay,
  clearCalculator,
  compute,
  handleButtonClick
};
