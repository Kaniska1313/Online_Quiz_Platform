/**
 * Quiz Data Structure and State Variables
 * 
 * This file contains the data structures needed to power the online quiz platform.
 * It is scalable and designed to be easily manipulated by UI logic.
 */

// Application State Variables
let currentCategory = null;
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let userAnswers = [];
let timerInterval;
const TIME_LIMIT = 15;
let timeRemaining = TIME_LIMIT;
let isQuizActive = false;
let isQuizCompleted = false;

// Quiz Question Database
const quizData = {
    "Web Development": [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Preprocessor",
                "Hyper Text Markup Language",
                "Hyper Text Multiple Language",
                "Hyper Tool Multi Language"
            ],
            correctAnswer: 1, // index of the correct option
            explanation: "HTML stands for Hyper Text Markup Language, the standard markup language for creating web pages."
        },
        {
            question: "What does CSS stand for?",
            options: [
                "Common Style Sheet",
                "Colorful Style Sheet",
                "Computer Style Sheet",
                "Cascading Style Sheets"
            ],
            correctAnswer: 3,
            explanation: "CSS stands for Cascading Style Sheets, used for describing the presentation of a document written in HTML."
        },
        {
            question: "Which HTML tag is used to define an internal style sheet?",
            options: [
                "<style>",
                "<script>",
                "<css>",
                "<link>"
            ],
            correctAnswer: 0,
            explanation: "The <style> element is used to define internal CSS styles within an HTML document."
        },
        {
            question: "Which CSS property is used to change the text color of an element?",
            options: [
                "fgcolor",
                "text-color",
                "color",
                "font-color"
            ],
            correctAnswer: 2,
            explanation: "The 'color' property in CSS is used to set the color of text."
        },
        {
            question: "Choose the correct HTML element for the largest heading:",
            options: [
                "<h6>",
                "<head>",
                "<heading>",
                "<h1>"
            ],
            correctAnswer: 3,
            explanation: "<h1> defines the most important heading, which is typically rendered as the largest."
        }
    ],
    
    "JavaScript": [
        {
            question: "Inside which HTML element do we put the JavaScript?",
            options: [
                "<js>",
                "<javascript>",
                "<scripting>",
                "<script>"
            ],
            correctAnswer: 3,
            explanation: "The <script> tag is used to embed or reference executable JavaScript code."
        },
        {
            question: "How do you write 'Hello World' in an alert box?",
            options: [
                "msg('Hello World');",
                "alertBox('Hello World');",
                "alert('Hello World');",
                "msgBox('Hello World');"
            ],
            correctAnswer: 2,
            explanation: "The alert() method displays an alert box with a specified message and an OK button."
        },
        {
            question: "How do you create a function in JavaScript?",
            options: [
                "function = myFunction()",
                "function:myFunction()",
                "function myFunction()",
                "create myFunction()"
            ],
            correctAnswer: 2,
            explanation: "A JavaScript function is defined with the function keyword, followed by a name, followed by parentheses ()."
        },
        {
            question: "How to write an IF statement in JavaScript?",
            options: [
                "if i = 5 then",
                "if i == 5 then",
                "if (i == 5)",
                "if i = 5"
            ],
            correctAnswer: 2,
            explanation: "An if statement in JavaScript requires parentheses around the condition: if (condition) { ... }"
        },
        {
            question: "How does a FOR loop start?",
            options: [
                "for (i <= 5; i++)",
                "for (i = 0; i <= 5; i++)",
                "for (i = 0; i <= 5)",
                "for i = 1 to 5"
            ],
            correctAnswer: 1,
            explanation: "A standard for loop contains three expressions separated by semicolons: initialization, condition, and increment."
        }
    ],
    
    "General Knowledge": [
        {
            question: "Which is the largest planet in our Solar System?",
            options: [
                "Earth",
                "Jupiter",
                "Saturn",
                "Mars"
            ],
            correctAnswer: 1,
            explanation: "Jupiter is the fifth planet from the Sun and the largest in the Solar System."
        },
        {
            question: "What is the capital of France?",
            options: [
                "Berlin",
                "Madrid",
                "Rome",
                "Paris"
            ],
            correctAnswer: 3,
            explanation: "Paris is the capital and most populous city of France."
        },
        {
            question: "Who wrote the play 'Hamlet'?",
            options: [
                "Charles Dickens",
                "William Shakespeare",
                "Jane Austen",
                "Mark Twain"
            ],
            correctAnswer: 1,
            explanation: "'The Tragedy of Hamlet, Prince of Denmark' is a tragedy written by William Shakespeare."
        },
        {
            question: "What is the chemical symbol for water?",
            options: [
                "O2",
                "CO2",
                "H2O",
                "HO"
            ],
            correctAnswer: 2,
            explanation: "Water is a chemical compound consisting of two hydrogen atoms and one oxygen atom (H2O)."
        },
        {
            question: "How many continents are there on Earth?",
            options: [
                "5",
                "6",
                "7",
                "8"
            ],
            correctAnswer: 2,
            explanation: "The 7 continents are Africa, Antarctica, Asia, Australia/Oceania, Europe, North America, and South America."
        }
    ],
    
    "Computer Basics": [
        {
            question: "What does CPU stand for?",
            options: [
                "Computer Personal Unit",
                "Central Process Unit",
                "Central Processor Unit",
                "Central Processing Unit"
            ],
            correctAnswer: 3,
            explanation: "The Central Processing Unit is the primary component of a computer that acts as its 'brain'."
        },
        {
            question: "Which of the following is considered an input device?",
            options: [
                "Monitor",
                "Printer",
                "Keyboard",
                "Speaker"
            ],
            correctAnswer: 2,
            explanation: "A keyboard is used to input data into a computer system."
        },
        {
            question: "What does RAM stand for?",
            options: [
                "Read Access Memory",
                "Random Access Memory",
                "Run Accept Memory",
                "Random Allocate Memory"
            ],
            correctAnswer: 1,
            explanation: "Random Access Memory is a form of computer memory that can be read and changed in any order."
        },
        {
            question: "1 Gigabyte (GB) is equal to:",
            options: [
                "1024 Megabytes",
                "1000 Megabytes",
                "1024 Kilobytes",
                "1000 Bytes"
            ],
            correctAnswer: 0,
            explanation: "In binary data measurement, 1 GB is strictly equal to 1024 MB (though contextually often approximated to 1000 MB)."
        },
        {
            question: "What is an Operating System?",
            options: [
                "A type of hardware",
                "A web browser",
                "System software that manages computer hardware",
                "A computer network"
            ],
            correctAnswer: 2,
            explanation: "An OS manages computer hardware, software resources, and provides common services for computer programs."
        }
    ]
};

// ==========================================
// 1. DOM ELEMENTS
// ==========================================
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const playerNameInput = document.getElementById('playerName');
const nameContainer = document.getElementById('name-container');
const categoryContainer = document.getElementById('category-container');
const categoryError = document.getElementById('category-error');

const timerContainer = document.getElementById('timer-container');
const timerText = document.getElementById('timer-text');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const quizWarning = document.getElementById('quiz-warning');

const resultMessage = document.getElementById('result-message');
const resultSubMessage = document.getElementById('result-sub-message');
const finalScore = document.getElementById('final-score');
const percentageScore = document.getElementById('percentage-score');
const correctAnswersText = document.getElementById('correct-answers');
const wrongAnswersText = document.getElementById('wrong-answers');
const retakeBtn = document.getElementById('retake-btn');
const homeBtn = document.getElementById('home-btn');

// ==========================================
// 2. INITIALIZATION & ROUTING
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    if (startBtn) {
        startBtn.addEventListener('click', startQuiz);
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', handleNextQuestion);
    }
    if (retakeBtn) {
        retakeBtn.addEventListener('click', retakeQuiz);
    }
    if (homeBtn) {
        homeBtn.addEventListener('click', goToHome);
    }
    
    // Real-time validation clear on input
    if (playerNameInput) {
        playerNameInput.addEventListener('input', () => {
            if (playerNameInput.classList.contains('is-invalid')) {
                validateName();
            }
        });
    }
    
    // Real-time validation clear on category selection
    const categoryInputs = document.querySelectorAll('input[name="category"]');
    categoryInputs.forEach(input => {
        input.addEventListener('change', () => {
            if (!categoryError.classList.contains('d-none')) {
                categoryError.classList.add('d-none');
            }
        });
    });
    
    // Routing
    window.addEventListener('hashchange', handleRouteChange);
    if (!window.location.hash) {
        window.location.hash = '#/home';
    } else {
        handleRouteChange();
    }
});

function handleRouteChange() {
    const hash = window.location.hash;
    
    if (startScreen) startScreen.classList.add('d-none');
    if (quizScreen) quizScreen.classList.add('d-none');
    if (resultScreen) resultScreen.classList.add('d-none');
    clearInterval(timerInterval);
    
    if (hash === '#/quiz') {
        if (!isQuizActive) {
            alert('Please select a category and enter your name to start the quiz.');
            window.location.hash = '#/home';
            return;
        }
        if (quizScreen) quizScreen.classList.remove('d-none');
        
        // If just starting, load first question. If resuming, just restart timer.
        if (currentQuestionIndex === 0 && selectedAnswer === null && userAnswers.length === 0) {
            loadQuestion();
        } else {
            startTimer();
        }
    } else if (hash === '#/result') {
        if (!isQuizCompleted) {
            window.location.hash = '#/home';
            return;
        }
        if (resultScreen) resultScreen.classList.remove('d-none');
        renderResults();
    } else {
        // Default to #/home
        if (startScreen) startScreen.classList.remove('d-none');
        
        isQuizActive = false;
        isQuizCompleted = false;
        resetQuizState();
        if (typeof setupForm !== 'undefined' && setupForm) setupForm.reset();
        currentCategory = null;
        if (categoryError) categoryError.classList.add('d-none');
    }
}

// ==========================================
// 3. VALIDATION & UTILITIES
// ==========================================
function triggerShake(element) {
    if (!element) return;
    element.classList.remove('shake');
    // Force reflow to restart animation
    void element.offsetWidth;
    element.classList.add('shake');
}

function validateName() {
    const name = playerNameInput.value.trim();
    // Name must be >= 2 chars and contain at least one letter
    const isValid = name.length >= 2 && /[a-zA-Z]/.test(name);
    
    if (isValid) {
        playerNameInput.classList.remove('is-invalid');
        playerNameInput.classList.add('is-valid');
        return true;
    } else {
        playerNameInput.classList.remove('is-valid');
        playerNameInput.classList.add('is-invalid');
        triggerShake(nameContainer);
        return false;
    }
}

function resetQuizState() {
    currentQuestionIndex = 0;
    selectedAnswer = null;
    score = 0;
    userAnswers = [];
    clearInterval(timerInterval);
    if (quizWarning) quizWarning.classList.add('d-none');
}

// ==========================================
// 4. TIMER LOGIC
// ==========================================
function updateTimerDisplay() {
    let seconds = timeRemaining < 10 ? `0${timeRemaining}` : timeRemaining;
    if (timerText) timerText.innerText = `00:${seconds}`;
}

function handleTimeOut() {
    selectedAnswer = null; 
    
    if (quizWarning) {
        quizWarning.innerHTML = '<i class="bi bi-alarm me-2"></i>Time\'s up!';
        quizWarning.classList.remove('d-none');
        triggerShake(quizWarning);
    }
    
    setTimeout(() => {
        const categoryData = quizData[currentCategory];
        userAnswers.push(null);
        currentQuestionIndex++;
        
        if (currentQuestionIndex < categoryData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function startTimer() {
    clearInterval(timerInterval);
    timeRemaining = TIME_LIMIT;
    updateTimerDisplay();
    
    if (timerContainer) {
        timerContainer.classList.remove('text-danger', 'pulse');
        timerContainer.classList.add('text-dark');
    }
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 5 && timeRemaining > 0) {
            if (timerContainer) {
                timerContainer.classList.remove('text-dark');
                timerContainer.classList.add('text-danger', 'pulse');
            }
        }
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            handleTimeOut();
        }
    }, 1000);
}

// ==========================================
// 5. QUIZ CORE LOGIC & DOM RENDERING
// ==========================================
function startQuiz() {
    const isNameValid = validateName();
    
    // Get selected category
    const selectedCategoryInput = document.querySelector('input[name="category"]:checked');
    let isCategoryValid = false;
    
    if (selectedCategoryInput && quizData[selectedCategoryInput.value]) {
        isCategoryValid = true;
        if (categoryError) categoryError.classList.add('d-none');
    } else {
        if (categoryError) categoryError.classList.remove('d-none');
        triggerShake(categoryContainer);
    }
    
    if (!isNameValid || !isCategoryValid) {
        return; 
    }

    currentCategory = selectedCategoryInput.value;
    
    isQuizActive = true;
    isQuizCompleted = false;
    resetQuizState();
    
    window.location.hash = '#/quiz';
}

function updateProgress() {
    const categoryData = quizData[currentCategory];
    if (!categoryData) return;
    
    const progressPercent = ((currentQuestionIndex + 1) / categoryData.length) * 100;
    
    if (progressBar) progressBar.style.width = `${progressPercent}%`;
    if (progressText) progressText.innerText = `Question ${currentQuestionIndex + 1} of ${categoryData.length}`;
}

function loadQuestion() {
    selectedAnswer = null;
    if (quizWarning) quizWarning.classList.add('d-none');
    
    updateProgress();
    startTimer();

    const categoryData = quizData[currentCategory];
    if (!categoryData || currentQuestionIndex >= categoryData.length) return;
    
    const currentQuestion = categoryData[currentQuestionIndex];

    // Display Question
    if (questionText) questionText.innerText = currentQuestion.question;

    // Display Options
    if (optionsContainer) {
        optionsContainer.innerHTML = ''; // Clear previous options
        const optionLabels = ['A', 'B', 'C', 'D'];
        
        currentQuestion.options.forEach((option, index) => {
            const btn = document.createElement('button');
            // Using the new glassmorphism CSS classes for options
            btn.className = 'option-btn text-start p-3 position-relative';
            btn.innerHTML = `<span class="fw-bold me-3 text-cyan">${optionLabels[index]}.</span> ${option}`;
            
            btn.addEventListener('click', () => selectAnswer(index, btn));
            optionsContainer.appendChild(btn);
        });
    }
}

function selectAnswer(selectedIndex, selectedBtn) {
    if (selectedAnswer !== null) return; // Prevent changing answer
    
    selectedAnswer = selectedIndex;
    
    // Remove warning if an answer is selected
    if (quizWarning) quizWarning.classList.add('d-none');
    
    // Visually highlight the selected option
    if (optionsContainer) {
        const allOptions = optionsContainer.children;
        for (let i = 0; i < allOptions.length; i++) {
            allOptions[i].classList.remove('selected');
        }
        selectedBtn.classList.add('selected');
    }
}

function handleNextQuestion() {
    // Prevent moving forward if no answer is selected
    if (selectedAnswer === null) {
        if (quizWarning) {
            quizWarning.innerHTML = '<i class="bi bi-exclamation-triangle-fill me-2"></i>Please select an answer before continuing.';
            quizWarning.classList.remove('d-none');
            triggerShake(quizWarning);
        }
        return;
    }
    
    clearInterval(timerInterval);
    
    const categoryData = quizData[currentCategory];
    const currentQuestion = categoryData[currentQuestionIndex];
    
    // Check answer and update score
    if (selectedAnswer === currentQuestion.correctAnswer) {
        score++;
    }
    
    // Store user's answer
    userAnswers.push(selectedAnswer);
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < categoryData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// ==========================================
// 6. RESULT GENERATION & RESTART FLOW
// ==========================================
function showResults() {
    isQuizCompleted = true;
    isQuizActive = false;
    window.location.hash = '#/result';
}

function renderResults() {
    const playerName = playerNameInput.value.trim();
    const categoryData = quizData[currentCategory];
    const totalQuestions = categoryData.length;
    const wrongAnswers = totalQuestions - score;
    const percentage = Math.round((score / totalQuestions) * 100);

    let performanceMessage = "";
    if (percentage >= 90) performanceMessage = "Excellent!";
    else if (percentage >= 70) performanceMessage = "Good Job!";
    else if (percentage >= 50) performanceMessage = "Average.";
    else performanceMessage = "Needs Practice.";

    if (resultMessage) resultMessage.innerText = `${performanceMessage} ${playerName}`;
    if (resultSubMessage) resultSubMessage.innerText = `You've completed the ${currentCategory} Quiz.`;
    if (finalScore) finalScore.innerHTML = `${score}<span class="fs-4 text-muted-glass">/${totalQuestions}</span>`;
    if (percentageScore) percentageScore.innerText = `${percentage}%`;
    if (correctAnswersText) correctAnswersText.innerText = score;
    if (wrongAnswersText) wrongAnswersText.innerText = wrongAnswers;
    
    // Set animated progress bar width
    if (progressBar) progressBar.style.width = `100%`;
    
    // Set animated progress ring percentage for result screen
    const resultRingContainer = document.getElementById('result-ring-container');
    if (resultRingContainer) {
        resultRingContainer.style.setProperty('--p', `${percentage}%`);
    }
}

function retakeQuiz() {
    isQuizActive = true;
    isQuizCompleted = false;
    resetQuizState();
    window.location.hash = '#/quiz';
}

function goToHome() {
    window.location.hash = '#/home';
}
