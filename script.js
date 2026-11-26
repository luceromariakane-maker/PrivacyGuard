/* ================================
   MOBILE NAVIGATION
================================ */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const allNavLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

allNavLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    });
});


/* ================================
   HEADER SCROLL EFFECT
================================ */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
});


/* ================================
   SCROLL REVEAL ANIMATION
================================ */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* ================================
   ACTIVE NAVIGATION LINK
================================ */

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentId = entry.target.id;

            allNavLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${currentId}`
                );
            });
        }
    });
}, {
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


/* ================================
   PRIVACY GUIDE ACCORDION
================================ */

const accordionButtons =
    document.querySelectorAll(".accordion-button");

accordionButtons.forEach(button => {
    button.addEventListener("click", () => {
        const item = button.parentElement;
        const content = item.querySelector(".accordion-content");
        const isOpen = item.classList.contains("open");

        document.querySelectorAll(".accordion-item").forEach(other => {
            other.classList.remove("open");

            other.querySelector(".accordion-content").style.maxHeight = null;

            other.querySelector(".accordion-button")
                .setAttribute("aria-expanded", "false");

            other.querySelector(".accordion-button span").textContent = "+";
        });

        if (!isOpen) {
            item.classList.add("open");
            content.style.maxHeight = content.scrollHeight + "px";

            button.setAttribute("aria-expanded", "true");
            button.querySelector("span").textContent = "−";
        }
    });
});


/* ================================
   PRIVACY AWARENESS QUIZ
================================ */

const questions = [
    {
        question: "What should you do before sharing personal information online?",
        answers: [
            "Share everything publicly",
            "Check whether sharing is necessary and safe",
            "Send information to strangers",
            "Ignore privacy settings"
        ],
        correct: 1,
        explanation: "Always think carefully before sharing personal information."
    },
    {
        question: "Which is an example of a strong password practice?",
        answers: [
            "Using your birthday",
            "Using the same password everywhere",
            "Creating unique and difficult-to-guess passwords",
            "Sharing your password with friends"
        ],
        correct: 2,
        explanation: "Unique passwords help reduce the risk of multiple accounts being compromised."
    },
    {
        question: "What is the main purpose of the Data Privacy Act of 2012?",
        answers: [
            "To eliminate all social media",
            "To protect personal information and privacy rights",
            "To prevent people from using the internet",
            "To remove online communication"
        ],
        correct: 1,
        explanation: "RA 10173 protects personal information while supporting responsible information processing."
    },
    {
        question: "What should you do when you receive a suspicious link?",
        answers: [
            "Click it immediately",
            "Forward it to everyone",
            "Enter your password",
            "Verify the sender and avoid clicking if suspicious"
        ],
        correct: 3,
        explanation: "Suspicious links may lead to phishing or malicious websites."
    },
    {
        question: "Which principle requires personal information to be relevant and not excessive?",
        answers: [
            "Transparency",
            "Proportionality",
            "Entertainment",
            "Publicity"
        ],
        correct: 1,
        explanation: "Proportionality means collecting only information that is adequate, relevant, and necessary for the stated purpose."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionCounter = document.getElementById("questionCounter");
const scoreDisplay = document.getElementById("scoreDisplay");
const progressFill = document.getElementById("progressFill");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextButton = document.getElementById("nextButton");
const quizContent = document.getElementById("quizContent");
const quizResult = document.getElementById("quizResult");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const restartButton = document.getElementById("restartButton");


function loadQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    questionCounter.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    progressFill.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    questionText.textContent = question.question;

    answerOptions.innerHTML = "";
    quizFeedback.textContent = "";
    nextButton.disabled = true;

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answerOptions.appendChild(button);
    });
}


function checkAnswer(selectedIndex, selectedButton) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const buttons = answerOptions.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === question.correct) {
        score++;
        quizFeedback.textContent = "Correct! " + question.explanation;
    } else {
        selectedButton.classList.add("wrong");
        quizFeedback.textContent = "Not quite. " + question.explanation;
    }

    scoreDisplay.textContent = `Score: ${score}`;
    nextButton.disabled = false;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "View Results"
            : "Next Question";
}


function showResults() {
    quizContent.hidden = true;
    quizResult.hidden = false;

    progressFill.style.width = "100%";

    finalScore.textContent =
        `You scored ${score} out of ${questions.length}.`;

    const percentage = (score / questions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent =
            "Excellent! You have a strong understanding of data privacy.";
    } else if (percentage >= 60) {
        resultMessage.textContent =
            "Good job! Keep learning and practicing safe online habits.";
    } else {
        resultMessage.textContent =
            "Keep studying! Review the protection tips and try again.";
    }
}


nextButton.addEventListener("click", () => {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});


restartButton.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    answered = false;

    quizResult.hidden = true;
    quizContent.hidden = false;

    nextButton.textContent = "Next Question";

    loadQuestion();
});


loadQuestion();


/* ================================
   BACK TO TOP BUTTON
================================ */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* ================================
   AUTOMATIC FOOTER YEAR
================================ */

document.getElementById("year").textContent =
    new Date().getFullYear();