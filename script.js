document.addEventListener('DOMContentLoaded', () => {
    const welcomeScreen = document.getElementById('welcome-screen');
    const quizContainer = document.getElementById('quiz-container');
    const successScreen = document.getElementById('success-screen');
    const startBtn = document.getElementById('start-btn');
    const questionBox = document.getElementById('question-box');
    const moduleTitle = document.getElementById('module-title');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const feedback = document.getElementById('feedback');
    const progressBar = document.getElementById('progress');
    const themeButtons = document.querySelectorAll('.theme-card');

    // Theme Selection Logic
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme');

            // Apply theme to body
            document.body.className = ''; // Clear existing
            document.body.classList.add(`theme-${theme}`);

            // Visual feedback on selection
            themeButtons.forEach(b => b.style.opacity = '0.5');
            btn.style.opacity = '1';
            btn.style.transform = 'scale(1.05)';

            // Show start button
            startBtn.classList.remove('hidden');
        });
    });

    const questions = [
        {
            module: "Module 1: Grammar Proficiency",
            question: "Select the correct sentence:",
            options: [
                "She don't like chocolate.",
                "She doesn't like chocolate.",
                "She no likes chocolate.",
                "She not like chocolate."
            ],
            answer: 1
        },
        {
            module: "Module 2: Vocabulary Assessment",
            question: "Which word is a synonym for 'Huge'?",
            options: [
                "Tiny",
                "Enormous",
                "Average",
                "Soft"
            ],
            answer: 1
        },
        {
            module: "Module 3: Preposition Analysis",
            question: "The cat is hiding _____ the table.",
            options: [
                "under",
                "on",
                "at",
                "to"
            ],
            answer: 0
        },
        {
            module: "Module 4: Verb Forms",
            question: "Yesterday, I _____ to the park.",
            options: [
                "go",
                "gone",
                "went",
                "going"
            ],
            answer: 2
        },
        {
            module: "Module 5: Final Challenge",
            question: "Unscramble the sentence: 'present / is / The / here'",
            options: [
                "The here is present.",
                "Present is the here.",
                "The present is here.",
                "Here the present is."
            ],
            answer: 2
        }
    ];

    let currentQuestionIndex = 0;

    startBtn.addEventListener('click', () => {
        // Animation out
        welcomeScreen.style.opacity = '0';
        setTimeout(() => {
            welcomeScreen.classList.remove('active');
            welcomeScreen.style.display = 'none'; // Ensure it's gone

            quizContainer.classList.add('active');
            quizContainer.style.opacity = '0';
            setTimeout(() => {
                quizContainer.style.opacity = '1';
            }, 50);

            loadQuestion();
        }, 500);
    });

    function loadQuestion() {
        const currentQuestion = questions[currentQuestionIndex];
        moduleTitle.textContent = currentQuestion.module;
        questionText.textContent = currentQuestion.question;
        optionsContainer.innerHTML = '';
        feedback.textContent = '';
        feedback.className = 'feedback'; // Reset classes

        // Update progress bar
        const progressPercent = (currentQuestionIndex / questions.length) * 100;
        progressBar.style.width = `${progressPercent}%`;

        currentQuestion.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.textContent = option;
            btn.classList.add('option-btn');
            btn.addEventListener('click', () => selectOption(index));
            optionsContainer.appendChild(btn);
        });
    }

    function selectOption(selectedIndex) {
        const currentQuestion = questions[currentQuestionIndex];
        const buttons = optionsContainer.querySelectorAll('.option-btn');

        // Disable all buttons
        buttons.forEach(btn => btn.disabled = true);

        if (selectedIndex === currentQuestion.answer) {
            buttons[selectedIndex].classList.add('correct');
            feedback.textContent = "Correct! Proceeding...";
            feedback.style.color = "var(--success-color)"; // Use variable

            setTimeout(() => {
                currentQuestionIndex++;
                if (currentQuestionIndex < questions.length) {
                    loadQuestion();
                } else {
                    finishQuiz();
                }
            }, 1200);
        } else {
            buttons[selectedIndex].classList.add('wrong');
            feedback.textContent = "Incorrect. Try again.";
            feedback.style.color = "var(--error-color)"; // Use variable

            setTimeout(() => {
                 buttons.forEach(btn => {
                     btn.disabled = false;
                     btn.classList.remove('wrong');
                 });
                 feedback.textContent = "";
            }, 1000);
        }
    }

    function finishQuiz() {
        quizContainer.classList.remove('active');
        successScreen.classList.add('active');
        // Final progress bar fill
        progressBar.style.width = '100%';
    }
});
