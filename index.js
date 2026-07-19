const btnEl = document.getElementById('convert-btn');
const lengthEl = document.getElementById('length-p');
const volumeEl = document.getElementById('volume-p');
const massEl = document.getElementById('mass-p');
const inputEl = document.getElementById('input-el');
const METERS_TO_FEET = 3.281;
const LITRES_TO_GALLONS = 0.264172;
const KILOGRAMS_TO_POUNDS = 2.20462;

btnEl.addEventListener('click', converter);

function getConversionSentence(val, rate, unitMetric, unitImperial) {
    const imperialVal = (val * rate).toFixed(3);
    const metricVal = (val / rate).toFixed(3);
    return `${val} ${unitMetric} = ${imperialVal} ${unitImperial} | ${val} ${unitImperial} = ${metricVal} ${unitMetric}`;
}

function converter() {
    const currentVal = Number(inputEl.value);
    if (!currentVal) {
        lengthEl.textContent = "No value entered.";
        volumeEl.textContent = "No value entered.";
        massEl.textContent = "No value entered.";
        return;
    }
    inputEl.value = currentVal;
    lengthEl.textContent = getConversionSentence(currentVal, METERS_TO_FEET, "meters", "feet");
    volumeEl.textContent = getConversionSentence(currentVal, LITRES_TO_GALLONS, "litres", "gallons"); 
    massEl.textContent = getConversionSentence(currentVal, KILOGRAMS_TO_POUNDS, "kilograms", "pounds");
}
