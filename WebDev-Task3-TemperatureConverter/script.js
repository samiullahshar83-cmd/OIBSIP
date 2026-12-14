// Temperature Converter: vanilla JavaScript

const form = document.getElementById("converter-form");
const input = document.getElementById("temp-input");
const errorMsg = document.getElementById("error-msg");
const outC = document.getElementById("out-c");
const outF = document.getElementById("out-f");
const outK = document.getElementById("out-k");
const mercury = document.getElementById("mercury");
const bulb = document.getElementById("bulb");

// Absolute zero in each scale
const ABSOLUTE_ZERO = { C: -273.15, F: -459.67, K: 0 };
const UNIT_NAMES = { C: "Celsius", F: "Fahrenheit", K: "Kelvin" };

// Accepts values like 25, -40, +3.5, .5, 12. (no letters, no "e", no spaces inside)
const NUMBER_PATTERN = /^[+-]?(\d+\.?\d*|\.\d+)$/;

function getSelectedUnit() {
  return document.querySelector('input[name="unit"]:checked').value;
}

/* ---------- Validation ---------- */

// Returns an error message, or "" when the input is valid.
function validate(rawValue, unit) {
  const value = rawValue.trim();

  if (value === "") {
    return "Enter a temperature value.";
  }
  if (!NUMBER_PATTERN.test(value)) {
    return "Enter a number only, such as 25 or -40.5. Letters and symbols are not allowed.";
  }

  const number = parseFloat(value);
  if (!Number.isFinite(number)) {
    return "That number is too large. Try a smaller value.";
  }
  if (number < ABSOLUTE_ZERO[unit]) {
    const limit = ABSOLUTE_ZERO[unit];
    return `Below absolute zero. Nothing can be colder than ${limit}${unit === "K" ? " K" : "°" + unit}. Enter a higher value.`;
  }
  return "";
}

function showError(message) {
  errorMsg.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

/* ---------- Conversion (via Celsius) ---------- */

function toCelsius(value, unit) {
  if (unit === "C") return value;
  if (unit === "F") return (value - 32) * 5 / 9;
  return value - 273.15; // Kelvin
}

function fromCelsius(celsius) {
  return {
    C: celsius,
    F: celsius * 9 / 5 + 32,
    K: celsius + 273.15,
  };
}

// Round to 2 decimals and drop floating point noise (e.g. 0.1 + 0.2)
function format(number) {
  const rounded = Math.round((number + Number.EPSILON) * 100) / 100;
  return (Object.is(rounded, -0) ? 0 : rounded).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });
}

/* ---------- Display ---------- */

function showResults(celsius) {
  const all = fromCelsius(celsius);
  outC.textContent = `${format(all.C)} °C`;
  outF.textContent = `${format(all.F)} °F`;
  outK.textContent = `${format(all.K)} K`;
  updateGauge(celsius);
}

function clearResults() {
  outC.textContent = outF.textContent = outK.textContent = "—";
  mercury.style.height = "0%";
}

// Gauge range: -50 °C to 150 °C. Colour shifts from blue (cold) to orange (hot).
function updateGauge(celsius) {
  const fraction = Math.min(Math.max((celsius + 50) / 200, 0), 1);
  const hue = 210 - fraction * 195;
  const colour = `hsl(${hue}, 80%, 50%)`;
  mercury.style.height = `${fraction * 100}%`;
  mercury.style.backgroundColor = colour;
  bulb.style.backgroundColor = colour;
}

/* ---------- Events ---------- */

function convert() {
  const unit = getSelectedUnit();
  const error = validate(input.value, unit);
  showError(error);

  if (error) {
    clearResults();
    return;
  }
  showResults(toCelsius(parseFloat(input.value), unit));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  convert();
});

// Real-time validation while typing (stay quiet until something is typed)
input.addEventListener("input", () => {
  if (input.value.trim() === "") {
    showError("");
    return;
  }
  showError(validate(input.value, getSelectedUnit()));
});

// Re-check the value when the unit changes (e.g. -10 is fine in °C but not in K)
document.querySelectorAll('input[name="unit"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    if (input.value.trim() !== "") showError(validate(input.value, getSelectedUnit()));
  });
});
