const tempInput = document.getElementById('tempInput');
const unitInput = document.getElementById('unitInput');
const unitOutput = document.getElementById('unitOutput');
const convertBtn = document.getElementById('convertBtn');
const resultDiv = document.getElementById('result');

convertBtn.addEventListener('click', () => {
  let temp = parseFloat(tempInput.value);

  if (isNaN(temp)) {
    resultDiv.textContent = "❌ Please enter a valid number!";
    resultDiv.style.color = "red";
    return;
  }

  let fromUnit = unitInput.value;
  let toUnit = unitOutput.value;
  let convertedTemp;

  // Same unit
  if (fromUnit === toUnit) {
    convertedTemp = temp;
  } else {
    // Convert to Celsius first
    let tempCelsius;
    switch(fromUnit) {
      case 'C':
        tempCelsius = temp;
        break;
      case 'F':
        tempCelsius = (temp - 32) * 5 / 9;
        break;
      case 'K':
        tempCelsius = temp - 273.15;
        break;
    }

    // Convert Celsius to target unit
    switch(toUnit) {
      case 'C':
        convertedTemp = tempCelsius;
        break;
      case 'F':
        convertedTemp = (tempCelsius * 9 / 5) + 32;
        break;
      case 'K':
        convertedTemp = tempCelsius + 273.15;
        break;
    }
  }

  // Round to 2 decimals
  convertedTemp = Math.round(convertedTemp * 100) / 100;

  resultDiv.textContent = `✅ ${convertedTemp} ${toUnit}`;
  resultDiv.style.color = "#4CAF50";
});
