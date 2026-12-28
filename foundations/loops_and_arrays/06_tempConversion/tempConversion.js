const convertToCelsius = function(fTemp) {
  if (Number.isFinite(fTemp)) {
    return Number(((fTemp-32) * 5 / 9).toFixed(1));
  } else {
    return "ERROR";
  }
};

const convertToFahrenheit = function(cTemp) {
  if (Number.isFinite(cTemp)) {
    return Number(((cTemp * 9 / 5) + 32).toFixed(1));
  } else {
    return "ERROR";
}
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
