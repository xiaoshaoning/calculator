
class Calculator {
    constructor() {
        this.current_input = '';
        this.previous_input = '';
        this.operator = null;
        this.result = null;
        this.display = null;
    }

    clear() {
        this.current_input = '';
        this.previous_input = '';
        this.operator = null;
        this.result = null;
        this.update_display('0');
    }

    append_number(number) {
        if (this.current_input === '0') {
            this.current_input = String(number);
        } else {
            this.current_input += String(number);
        }
        this.update_display(this.current_input);
    }

    choose_operator(op) {
        if (this.current_input === '') {
            return;
        }

        if (this.previous_input !== '') {
            this.calculate();
        }

        this.operator = op;
        this.previous_input = this.current_input;
        this.current_input = '';
    }

    calculate() {
        if (this.previous_input === '' || this.current_input === '' || this.operator === null) {
            return;
        }

        const prev = parseFloat(this.previous_input);
        const current = parseFloat(this.current_input);
        let result;

        if (this.operator === '+') {
            result = prev + current;
        } else if (this.operator === '-') {
            result = prev - current;
        } else if (this.operator === '*') {
            result = prev * current;
        } else if (this.operator === '/') {
            if (current === 0) {
                this.update_display('Error');
                return;
            }
            result = prev / current;
        } else if (this.operator === '%') {
            if (current === 0) {
                this.update_display('Error');
                return;
            }
            result = prev % current;
        } else {
            return;
        }

        this.result = result;
        this.current_input = String(result);
        this.previous_input = '';
        this.operator = null;
        this.update_display(this.current_input);
    }

    update_display(value) {
        this.display = value;
        const displayElement = document.getElementById('display');
        if (displayElement) {
            // Format large numbers for better display
            let displayValue = value;
            if (value.length > 10) {
                // Use scientific notation for very large numbers
                const num = parseFloat(value);
                if (Math.abs(num) > 1e10 || (Math.abs(num) < 1e-6 && num !== 0)) {
                    displayValue = num.toExponential(6);
                } else {
                    // Truncate long numbers
                    displayValue = parseFloat(value).toPrecision(10);
                }
            }
            displayElement.textContent = displayValue;
        }
    }

    toggle_sign() {
        if (this.current_input !== '' && this.current_input !== '0') {
            if (this.current_input.startsWith('-')) {
                this.current_input = this.current_input.substring(1);
            } else {
                this.current_input = '-' + this.current_input;
            }
            this.update_display(this.current_input);
        }
    }

    calculate_percentage() {
        // Set the operator to modulus operation
        this.choose_operator('%');
    }

    handle_button_click(button_value) {
        if ('0123456789'.includes(button_value)) {
            this.append_number(button_value);
        } else if ('+-*/%'.includes(button_value)) {
            this.choose_operator(button_value);
        } else if (button_value === '=') {
            this.calculate();
        } else if (button_value === 'C') {
            this.clear();
        } else if (button_value === '.') {
            if (!this.current_input.includes('.')) {
                if (this.current_input === '') {
                    this.current_input = '0';
                }
                this.current_input += '.';
                this.update_display(this.current_input);
            }
        } else if (button_value === '+/−') {
            this.toggle_sign();
        } else if (button_value === '%') {
            this.calculate_percentage();
        }
    }
}

// Initialize calculator
const calculator = new Calculator();
calculator.clear();

// Export for use in HTML
window.calculator = calculator;