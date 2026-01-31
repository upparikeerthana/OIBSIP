const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let expression = ''; // Stores the full expression as a string

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;

    if (value === 'C') {
      expression = '';
      display.value = '';
    } 
    else if (value === '=') {
      try {
        // Replace custom symbols with JS operators
        let evalExpression = expression.replace(/×/g, '*').replace(/÷/g, '/');
        let result = eval(evalExpression);
        display.value = result;
        expression = result.toString();
      } catch {
        display.value = "Error";
        expression = '';
      }
    } 
    else {
      expression += value;
      display.value = expression;
    }
  });
});
