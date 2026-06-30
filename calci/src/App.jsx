import React, { useState } from 'react';

// Helper function to perform basic arithmetic. Throws an error on division by zero.
export function calculate(operand1, operand2, operator) {
  switch (operator) {
    case '+':
      return operand1 + operand2;
    case '-':
      return operand1 - operand2;
    case '*':
      return operand1 * operand2;
    case '/':
      if (operand2 === 0) {
        throw new Error('Division by zero');
      }
      return operand1 / operand2;
    default:
      // If no operator is provided, just return the second operand.
      return operand2;
  }
}

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [operand1, setOperand1] = useState(null);
  const [operator, setOperator] = useState(null);
  const [awaitingSecondOperand, setAwaitingSecondOperand] = useState(false);

  const handleButtonClick = (value) => {
    // Digits and decimal point
    if (/[0-9.]/.test(value)) {
      if (awaitingSecondOperand) {
        // Start new operand
        setDisplay(value === '.' ? '0.' : value);
        setAwaitingSecondOperand(false);
      } else {
        setDisplay((prev) => {
          // Prevent multiple leading zeros
          if (prev === '0' && value !== '.') return value;
          // Prevent multiple decimals
          if (value === '.' && prev.includes('.')) return prev;
          return prev + value;
        });
      }
      return;
    }

    // Clear
    if (value === 'C') {
      setDisplay('0');
      setOperand1(null);
      setOperator(null);
      setAwaitingSecondOperand(false);
      return;
    }

    // Backspace
    if (value === '⌫') {
      setDisplay((prev) => {
        if (prev.length > 1) {
          return prev.slice(0, -1);
        }
        return '0';
      });
      return;
    }

    // Operators
    if (['+', '-', '*', '/'].includes(value)) {
      setOperand1(parseFloat(display));
      setOperator(value);
      setAwaitingSecondOperand(true);
      return;
    }

    // Equals
    if (value === '=') {
      if (operator && operand1 != null) {
        const second = parseFloat(display);
        try {
          const result = calculate(operand1, second, operator);
          setDisplay(String(result));
        } catch (e) {
          // Division by zero or other calculation errors
          setDisplay('Error');
        }
        // Reset calculator state after evaluation
        setOperand1(null);
        setOperator(null);
        setAwaitingSecondOperand(false);
      }
      return;
    }
  };

  // Reusable button component
  const CalculatorButton = ({ children, onClick, className = '' }) => (
    <button
      onClick={() => onClick(children)}
      className={`w-full h-16 text-xl font-medium rounded ${className}`}
    >
      {children}
    </button>
  );

  // Button layout (4x5 grid). '0' spans two columns.
  const buttons = [
    'C', '⌫', '/', '*',
    '7', '8', '9', '-',
    '4', '5', '6', '+',
    '1', '2', '3', '=',
    '0', '.'
  ];

  return (
    <div className="max-w-xs mx-auto p-4 bg-gray-100 rounded-lg shadow-lg">
      {/* Display */}
      <div className="bg-white text-right text-3xl p-2 rounded mb-2 overflow-x-auto" data-testid="display">
        {display}
      </div>
      {/* Buttons Grid */}
      <div className="grid grid-cols-4 gap-2">
        {buttons.map((label, idx) => {
          if (label === '0') {
            return (
              <CalculatorButton key={idx} onClick={handleButtonClick} className="col-span-2">
                {label}
              </CalculatorButton>
            );
          }
          return (
            <CalculatorButton key={idx} onClick={handleButtonClick}>
              {label}
            </CalculatorButton>
          );
        })}
        {/* Placeholder to complete the 4‑column layout on the last row */}
        <div className="invisible" />
      </div>
    </div>
  );
}

export default Calculator;
