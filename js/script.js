// 1. French Audio Pronunciation Helper (Web Speech API)
function speakFrench(phrase) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Stop any currently playing audio
        const utterance = new SpeechSynthesisUtterance(phrase);
        utterance.lang = 'fr-FR';
        utterance.rate = 0.85; // Slightly slower for beginner clarity
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Sorry, your browser does not support built-in audio pronunciation.");
    }
}

// 2. Interactive Checklist Counter (Runs on getting-started.html)
document.addEventListener("DOMContentLoaded", () => {
    const checkboxes = document.querySelectorAll(".checklist-item");
    const statusText = document.getElementById("checklist-status");

    if (checkboxes.length > 0 && statusText) {
        checkboxes.forEach(box => {
            box.addEventListener("change", () => {
                const checkedCount = document.querySelectorAll(".checklist-item:checked").length;
                statusText.textContent = `${checkedCount} of ${checkboxes.length} items ready`;
                if (checkedCount === checkboxes.length) {
                    statusText.className = "badge bg-success fs-6";
                    statusText.textContent = "All set! You're ready for the Tutorial.";
                } else {
                    statusText.className = "badge bg-secondary fs-6";
                }
            });
        });
    }

    // 3. Render 10-Question Quiz (Runs on practice.html)
    const quizContainer = document.getElementById("quiz-questions");
    if (quizContainer) {
        renderQuiz(quizContainer);
    }
});

const quizData = [
    {
        question: "1. How do you say 'Hello' or 'Good morning' in French?",
        options: ["Au revoir", "Bonjour", "Merci", "Bonsoir"],
        answer: 1
    },
    {
        question: "2. What does 'Comment ça va ?' mean?",
        options: ["What is your name?", "Where are you from?", "How is it going?", "See you later"],
        answer: 2
    },
    {
        question: "3. Which word means 'Goodbye'?",
        options: ["Salut", "À bientôt", "Au revoir", "Ça va bien"],
        answer: 2
    },
    {
        question: "4. How do you say the number '5' in French?",
        options: ["Trois", "Cinq", "Sept", "Neuf"],
        answer: 1
    },
    {
        question: "5. Which day of the week is 'Lundi'?",
        options: ["Monday", "Wednesday", "Friday", "Sunday"],
        answer: 0
    },
    {
        question: "6. What does 'Quelle heure est-il ?' ask?",
        options: ["How old are you?", "What day is it?", "What time is it?", "How are you?"],
        answer: 2
    },
    {
        question: "7. Which pronoun means 'I' in French?",
        options: ["Tu", "Il", "Nous", "Je"],
        answer: 3
    },
    {
        question: "8. How do you say 'I am' using the verb être?",
        options: ["J'ai", "Je suis", "Tu es", "Il est"],
        answer: 1
    },
    {
        question: "9. How do you say 'I have' using the verb avoir?",
        options: ["J'ai", "Je suis", "Tu as", "Nous avons"],
        answer: 0
    },
    {
        question: "10. Which letter at the end of French words is usually silent?",
        options: ["The letter 'a'", "The letter 's'", "The letter 'o'", "The letter 'é'"],
        answer: 1
    }
];

function renderQuiz(container) {
    quizData.forEach((item, qIndex) => {
        let optionsHTML = "";
        item.options.forEach((option, oIndex) => {
            optionsHTML += `
                <div class="form-check">
                    <input class="form-check-input" type="radio" name="question${qIndex}" id="q${qIndex}_o${oIndex}" value="${oIndex}">
                    <label class="form-check-label" for="q${qIndex}_o${oIndex}">${option}</label>
                </div>
            `;
        });

        container.innerHTML += `
            <div class="card p-3 mb-3 shadow-sm" id="card-${qIndex}">
                <h5 class="mb-2">${item.question}</h5>
                ${optionsHTML}
            </div>
        `;
    });
}

function gradeQuiz() {
    let score = 0;

    quizData.forEach((item, qIndex) => {
        const selected = document.querySelector(`input[name="question${qIndex}"]:checked`);
        const card = document.getElementById(`card-${qIndex}`);
        card.classList.remove("border-success", "border-danger", "border", "border-2");

        if (selected && parseInt(selected.value) === item.answer) {
            score++;
            card.classList.add("border", "border-success", "border-2");
        } else {
            card.classList.add("border", "border-danger", "border-2");
        }
    });

    const resultBox = document.getElementById("quiz-result");
    resultBox.classList.remove("d-none", "alert-success", "alert-warning");
    resultBox.classList.add(score >= 7 ? "alert-success" : "alert-warning");
    resultBox.innerHTML = `<strong>You scored ${score} out of ${quizData.length}!</strong> Review any red-outlined cards above to check your answers.`;
}