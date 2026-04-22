# Simple Calculator

A lightweight web-based calculator application with two calculator interfaces for basic arithmetic operations.

## Features

- **Two Calculator Interfaces:**
  - Main calculator with a display screen and number grid (0-9)
  - Secondary calculator with two input fields for direct number entry
  
- **Supported Operations:**
  - Addition (+)
  - Subtraction (-)
  - Multiplication (*)
  - Division (/)
  
- **Additional Functions:**
  - Clear button (C) to reset calculations
  - Display screen shows calculation results
  - Error handling for division by zero

## Project Structure

```
calc/
├── index.html      # HTML structure for both calculators
├── main.js         # Logic for the main calculator interface
├── next.js         # Logic for the secondary calculator interface
├── styles.css      # Styling for the application
└── readme.md       # This file
```

## How to Use

1. Open `index.html` in a web browser
2. **Main Calculator:**
   - Click number buttons (0-9) to enter numbers
   - Click an operation button (+, -, *, /)
   - Enter the second number
   - Click = to see the result
   - Click C to clear
   
3. **Secondary Calculator:**
   - Enter the first number in the "First Number" field
   - Enter the second number in the "second Number" field
   - Click an operation button to calculate
   - Click C to clear all fields

## Files Overview

| File | Purpose |
|------|---------|
| `index.html` | Contains the HTML structure for both calculator interfaces |
| `main.js` | Handles calculations for the main calculator with display screen |
| `next.js` | Handles calculations for the secondary calculator with input fields |
| `styles.css` | Contains all styling for the application |

## Technical Details

- **No dependencies** - Pure vanilla JavaScript, HTML, and CSS
- **Responsive design** - Works on different screen sizes
- **Error handling** - Division by zero is prevented with "EROR" message
- **Number parsing** - Uses `Number()` conversion to ensure proper arithmetic operations

## Browser Compatibility

Works on all modern browsers (Chrome, Firefox, Safari, Edge)

## Future Improvements

- Add decimal point support
- Add keyboard input support
- Add calculation history
- Add scientific calculator mode
- Improve error messages