# Online Quiz Platform

An interactive, responsive, and fully client-side Online Quiz Platform built with HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript. This intermediate-level project features complex client-side validation, a real-time countdown timer, dynamic DOM manipulation, hash-based client-side routing, and a comprehensive result generation system.

## 🚀 Features

- **Dynamic Quiz Interface**: Questions and options are generated dynamically based on the selected category without page reloads.
- **Client-Side Routing**: Single Page Application (SPA) feel with hash-based routing (`#/home`, `#/quiz`, `#/result`).
- **Route Protection**: Users cannot access the quiz without entering valid details, nor the results without completing a quiz.
- **Real-Time Countdown Timer**: Each question features a strictly managed 15-second timer that visually pulses and turns red when time is running low. It automatically handles timeouts.
- **Complex Validation**: The start form validates the user's name (length and alphanumeric characters) and ensures a category is explicitly selected, complete with shake animations for errors.
- **Score & Result Generation**: Dynamically calculates the user's score, percentage, and generates a personalized performance message along with a breakdown of correct and wrong answers.
- **Interactive UI/UX**: Clean, responsive design powered by Bootstrap 5 with custom CSS micro-animations, hover effects, and a modern aesthetic.

## 🛠️ Tech Stack

- **HTML5**: Semantic structure and layout.
- **CSS3**: Custom animations (pulse, shake, fade-in), flexbox/grid adjustments, and styling.
- **Bootstrap 5**: Responsive grid, cards, form controls, buttons, and utility classes.
- **Vanilla JavaScript**: State management, DOM manipulation, routing, timer intervals, and validation logic.

## 📁 Folder Structure

```
/
├── index.html          # Main HTML entry point containing all screens
├── css/
│   └── style.css       # Custom stylesheets and animation keyframes
├── js/
│   └── script.js       # Core quiz logic, routing, and DOM manipulation
└── README.md           # Project documentation
```

## 💻 How to Run Locally

Since this application is entirely client-side, you don't need a complex backend or build process to run it.

1. **Clone or Download** the repository to your local machine.
2. **Open the Project Folder** in your preferred code editor (e.g., VS Code).
3. **Launch a Local Web Server**:
   - *Option A*: Use the **Live Server** extension in VS Code. Right-click `index.html` and select "Open with Live Server".
   - *Option B*: If you have Node.js installed, you can use `npx live-server` in the root directory via your terminal.
4. The application will open in your default web browser (typically at `http://127.0.0.1:8080` or `http://localhost:5500`).

## 🧠 Quiz Flow

1. **Home Screen (`#/home`)**: Enter your name and select a quiz category. Validation ensures valid inputs.
2. **Quiz Screen (`#/quiz`)**: Answer questions against a 15-second timer. The progress bar tracks your journey.
3. **Result Screen (`#/result`)**: View your final score, percentage, and a breakdown of performance. Click "Retake Quiz" to try again!
