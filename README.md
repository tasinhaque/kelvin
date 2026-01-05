# Kelvin - Real-Time Temperature Converter

**Kelvin** is a clean, minimalist web application designed for instantaneous temperature conversion between **Celsius**, **Fahrenheit**, and **Kelvin**. This project focuses on providing real-time output as the user types, eliminating the need for a "convert" button.

### Live Preview : https://kelvin-temp-converter.netlify.app/


## Features

* **Real-Time Output:** Updates all temperature scales instantly as you type.
* **Three-Way Conversion:** Supports input from any unit (Celsius, Fahrenheit or Kelvin) and converts to the remaining two.
* **High Precision:** All results are rounded to 2 decimal places for accuracy.
* **Clean Design:** A modern UI built with the Poppins font and a responsive layout.
* **Automatic Reset:** Clearing an input field automatically resets the other values.

## Technical Overview

### Conversion Logic
The application uses the following mathematical formulas to ensure precise results:

* **Celsius to Others:**
    * $T_{°F} = (T_{°C} \times 1.8) + 32$
    * $T_{K} = T_{°C} + 273.15$
* **Fahrenheit to Others:**
    * $T_{°C} = (T_{°F} - 32) \times \frac{5}{9}$
    * $T_{K} = ((T_{°F} - 32) \times \frac{5}{9}) + 273.15$
* **Kelvin to Others:**
    * $T_{°C} = T_{K} - 273.15$
    * $T_{°F} = ((T_{K} - 273.15) \times 1.8) + 32$

### Built With
* **HTML5:** Semantic structure for input fields.
* **CSS3:** Custom styling using Flexbox and Google Fonts.
* **JavaScript (ES6):** Logic for DOM manipulation and mathematical conversions.

## Project Structure
```text
├── index.html   # The main structure of the converter
├── style.css    # Styling for the container and inputs
└── script.js    # Logic for real-time calculations