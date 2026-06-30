# SimpleCalc

**SimpleCalc** is a lightweight, web‑based calculator built with vanilla HTML, CSS, and JavaScript. It provides a clean, responsive UI for performing basic arithmetic operations (addition, subtraction, multiplication, division) without any external dependencies.

---

## Tech Stack
- **HTML5** – Structure and semantic markup.
- **CSS3** – Styling, layout, and responsive design.
- **JavaScript (ES6)** – Core calculator logic and DOM interaction.

---

## Features
- Simple, intuitive keypad layout.
- Support for the four basic operators (`+`, `-`, `*`, `/`).
- Clear (`C`) button to reset the calculator.
- Decimal point handling with prevention of multiple decimals in a single number.
- Real‑time display updates with ARIA live region for accessibility.
- Responsive design that works on desktop and mobile browsers.
- Graceful handling of division‑by‑zero (displays `Error`).

---

## Setup
1. **Clone the repository**
   ```bash
   git clone https://github.com/your‑username/simplecalc.git
   cd simplecalc
   ```
2. **Open the app**
   - The easiest way is to double‑click `index.html` and open it in your default browser.
   - For a more realistic environment (e.g., to avoid CORS warnings), you can serve the folder with a lightweight local server:
   ```bash
   npx serve .
   # then open the URL printed by the command, typically http://localhost:5000
   ```

---

## Usage
- **Display** – Shows the current input or result. It starts at `0` and updates after each button press.
- **Buttons**
  - **Digits (0‑9) & `.`** – Build the number you want to calculate.
  - **Operators (`+`, `-`, `*`, `/`)** – Choose an operation. Selecting an operator stores the current number and prepares the display for the next operand.
  - **`C` (Clear)** – Resets the calculator to its initial state.
  - **`=` (Equals)** – Computes the result using the stored operator and operands, then shows the outcome.
- **Interaction** – Click any button with a mouse or tap on touch devices. The calculator updates instantly.

---

## Development Notes
- **Core logic** lives in `script.js`. It defines:
  - `calcState` – the single source of truth for the current input, previous value, selected operator, and display‑reset flag.
  - Helper functions (`isOperator`, `compute`, `updateDisplay`, `clearCalculator`).
  - Event handling that wires each keypad button to `handleButtonClick`.
- **Styling** is in `style.css`. The stylesheet uses CSS Grid for the keypad, custom colors for operators, equals, and clear buttons, and media queries for mobile responsiveness.
- **HTML markup** (`index.html`) provides the structural layout and ARIA attributes for accessibility.
- **Extending the calculator**
  - To add more operations (e.g., `%`, `±`, or scientific functions), update the UI in `index.html`, add corresponding styles in `style.css`, and extend the `isOperator` and `compute` functions in `script.js`.
  - For unit testing, the module exposes its functions via `window.calc`.

---

## License
This project is licensed under the **MIT License** – see the `LICENSE` file for details.
