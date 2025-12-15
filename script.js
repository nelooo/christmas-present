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
        welcomeScreen.classList.remove('active');
        quizContainer.classList.add('active');
        loadQuestion();
    });

    function loadQuestion() {
        const currentQuestion = questions[currentQuestionIndex];
        moduleTitle.textContent = currentQuestion.module;
        questionText.textContent = currentQuestion.question;
        optionsContainer.innerHTML = '';
        feedback.textContent = '';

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
            feedback.style.color = "#27ae60";

            setTimeout(() => {
                currentQuestionIndex++;
                if (currentQuestionIndex < questions.length) {
                    loadQuestion();
                } else {
                    finishQuiz();
                }
            }, 1500);
        } else {
            buttons[selectedIndex].classList.add('wrong');
            feedback.textContent = "Incorrect. Try again.";
            feedback.style.color = "#c0392b";

            // Re-enable buttons after a short delay so they can try again?
            // Or maybe just show the correct one and move on?
            // "Intensive training" might imply you have to get it right.
            // Let's let them try again after 1 second.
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
        // Confetti or sound could go here
    }
});
