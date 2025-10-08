
let display = document.getElementById('display');
    let currentInput = '';

    function appendNumber(num) {
      if (display.innerText === '0' && num !== '.') {
        currentInput = num;
      } else {
        currentInput += num;
      }
      display.innerText = currentInput;
    }

    function appendOperator(op) {
      if (currentInput === '') return;
      let lastChar = currentInput.slice(-1);
      if (['+', '-', '*', '/'].includes(lastChar)) return;
      currentInput += op;
      display.innerText = currentInput;
    }

    function clearDisplay() {
      currentInput = '';
      display.innerText = '0';
    }

    function deleteLast() {
      currentInput = currentInput.slice(0, -1);
      display.innerText = currentInput || '0';
    }

    function calculate() {
      try {
        let result = eval(currentInput);
        display.innerText = result;
        currentInput = result.toString();
      } catch {
        display.innerText = 'Error';
        currentInput = '';
      }
    }
     