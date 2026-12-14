# Temperature Converter

**Oasis Infobyte Student Internship Program (OIBSIP) · Web Development & Designing · Task 3**

A simple web tool that converts a temperature between Celsius, Fahrenheit and Kelvin. It checks the input as you type and shows all three results at once.

## Features

- Numeric input with real-time validation (letters and symbols show an error message)
- Choose the input unit: Celsius, Fahrenheit or Kelvin
- Convert button (pressing Enter also works)
- Results shown in all three units with correct labels
- Friendly message when the value is below absolute zero (−273.15 °C, −459.67 °F, 0 K)
- Centred, responsive layout with a small thermometer that reacts to the temperature

## Tech Stack

HTML5, CSS3, JavaScript (vanilla, no libraries)

## Formulas Used

| Conversion | Formula |
|---|---|
| Celsius → Fahrenheit | °F = °C × 9/5 + 32 |
| Fahrenheit → Celsius | °C = (°F − 32) × 5/9 |
| Celsius → Kelvin | K = °C + 273.15 |
| Kelvin → Celsius | °C = K − 273.15 |

## How to Run

1. Download or clone this repository.
2. Open the `WebDev-Task3-TemperatureConverter` folder.
3. Double-click `index.html` to open it in your browser. No installation needed.

## Project Structure

```
WebDev-Task3-TemperatureConverter/
├── index.html
├── style.css
├── script.js
├── screenshot.png
└── README.md
```

## Screenshot

![Temperature Converter](screenshot.png)

## Author

Sami · BSSE student, SZABIST
