// Calculator logic for the simple calculator app
// This script is included via a <script src="scripts/calculator.js" defer> tag in index.html.
// It does not use ES modules, so the Calculator class is attached to the global window object for debugging.

/**
 * Calculator class handles the core functionality of the calculator.
 * It manages the display, operands, operations, and user interactions via
 * button clicks and keyboard events.
 */
class Calculator {
  /**
   * @param {HTMLInputElement} displayElement - The input element used as the calculator display.
   */
  constructor(displayElement) {
    this.displayElement = displayElement;
    // Initialize state
    this.clearAll();
    // Bind event handlers to preserve `this`
    this.handleButtonClick = this.handleButtonClick.bind(this);
    this.handleKeyboard = this.handleKeyboard.bind(this);
  }

  /** Reset the calculator to its initial state and update the display. */
  clearAll() {
    this.currentOperand = '';
    this.previousOperand = '';
    this.operation = null;
    this.updateDisplay();
  }

  /** Remove the last character from the current operand and update the display. */
  clearEntry() {
    if (this.currentOperand) {
      this.currentOperand = this.currentOperand.slice(0, -1);
    }
    this.updateDisplay();
  }

  /**
   * Append a digit or decimal point to the current operand.
   * @param {string} number - The character to append ("0"-"9" or ".").
   */
  appendNumber(number) {
    if (number === '.' && this.currentOperand.includes('.')) return;
    // Prevent leading zeros like "00" unless after decimal point
    if (number === '0' && this.currentOperand === '0') return;
    this.currentOperand = this.currentOperand.toString() + number;
    this.updateDisplay();
  }

  /**
   * Choose an arithmetic operation.
   * Moves the current operand to previousOperand, stores the operation,
   * and clears the current operand for the next input.
   * @param {string} op - One of '+', '-', '*', '/'
   */
  chooseOperation(op) {
    if (!this.currentOperand) return;
    // If there is already a previous operand, compute it first (chain operations)
    if (this.previousOperand) {
      this.compute();
    }
    this.operation = op;
    this.previousOperand = this.currentOperand;
    this.currentOperand = '';
    this.updateDisplay();
  }

  /** Perform the pending computation based on the stored operation. */
  compute() {
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);
    if (isNaN(prev) || isNaN(current)) return;
    let computation;
    switch (this.operation) {
      case '+':
        computation = prev + current;
        break;
      case '-':
        computation = prev - current;
        break;
      case '*':
        computation = prev * current;
        break;
      case '/':
        if (current === 0) {
          this.currentOperand = 'Error';
          this.previousOperand = '';
          this.operation = null;
          this.updateDisplay();
          return;
        }
        computation = prev / current;
        break;
      default:
        return;
    }
    // Trim trailing zeros for integer results
    this.currentOperand = Number.isInteger(computation) ? computation.toString() : computation.toString();
    this.previousOperand = '';
    this.operation = null;
    this.updateDisplay();
  }

  /** Update the calculator's display element with the appropriate value. */
  updateDisplay() {
    // Show the current operand if present, otherwise show the previous operand or 0.
    this.displayElement.value = this.currentOperand || this.previousOperand || '';
  }

  /**
   * Handle click events on calculator buttons.
   * The button's `data-key` attribute determines its role.
   * @param {MouseEvent} event
   */
  handleButtonClick(event) {
    const key = event.target.dataset.key;
    if (!key) return; // Click outside a button
    if (key === 'C') {
      this.clearAll();
    } else if (key === 'CE') {
      this.clearEntry();
    } else if (key === '=') {
      this.compute();
    } else if (['+', '-', '*', '/'].includes(key)) {
      this.chooseOperation(key);
    } else if (/[0-9]/.test(key) || key === '.') {
      this.appendNumber(key);
    }
    // No explicit call to updateDisplay here because each method already does it.
  }

  /**
   * Handle keyboard input for calculator functionality.
   * Maps keys to the same actions as button clicks.
   * @param {KeyboardEvent} event
   */
  handleKeyboard(event) {
    const { key } = event;
    if (key >= '0' && key <= '9') {
      this.appendNumber(key);
    } else if (key === '.' ) {
      this.appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
      this.chooseOperation(key);
    } else if (key === 'Enter' || key === '=') {
      event.preventDefault(); // Prevent form submission if any
      this.compute();
    } else if (key === 'Escape') {
      this.clearAll();
    } else if (key === 'Backspace') {
      this.clearEntry();
    }
  }
}

// Instantiate the calculator once the DOM is ready (deferred script ensures DOM is parsed).
const displayElement = document.getElementById('display');
if (displayElement) {
  const calculator = new Calculator(displayElement);

  // Attach click listeners to all calculator buttons.
  const buttons = document.querySelectorAll('.buttons button');
  buttons.forEach(button => button.addEventListener('click', calculator.handleButtonClick));

  // Attach keyboard listener to the window.
  window.addEventListener('keydown', calculator.handleKeyboard);

  // Expose for debugging (optional).
  window.Calculator = Calculator;
  window.calculator = calculator;
} else {
  console.error('Calculator display element not found.');
}
