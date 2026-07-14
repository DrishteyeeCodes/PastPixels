const questions = [
    { question: "1.What does BC stand for in the historical timeline?", answer: "before christ" },
    { question: "2. What are ancient handwritten documents called?", answer: "manuscripts" },
    { question: "3. What is the name of writings carved into stones or metals?", answer: "inscriptions" },
    { question: "4. Which method is used to determine the age of ancient organic materials?", answer: "carbon" },
    { question: "5. What does AD stands for?", answer: "anno domini" },
    { question: "6. What are non-written sources of history, like tools and pottery, called", answer: "artifacts" },
    { question: "7. What is the field that studies ancient human remains and artifacts?", answer: "archaeology" },
    { question: "8. What is the script of the Indus Valley Civilization called?", answer: "undeciphered" },
    { question: "9. What was the method used by early humans to pass down knowledge before writing?", answer: "oral" },
    { question: "10. Who was the famous Moroccan traveler who documented his journeys?", answer: "battuta" },
    { question: "11. What are drawings made by prehistoric humans on cave walls called?", answer: "rock" },
    { question: "12. WWhat ancient Indian texts contain knowledge about religion and culture?", answer: "vedas" },
];

let currentQuestionIndex = 0;
let wrongAnswersCount = 0;
const maxLives = 3;
const kingElement = document.querySelector(".king1");
const coins = document.querySelectorAll(".coin");
const hearts = document.querySelectorAll(".heart");
let step = 0;
let currentCoinCount = 0;
const coinCounterElement = document.getElementById("coin-count-display");

const path = [
    { top: "65%", left: "57%" },
    { top: "65%", left: "70%" },
    { top: "65%", left: "83%" },
    { top: "65%", left: "96%" },
    { top: "50%", left: "96%" },
    { top: "35%", left: "95%" },
    { top: "35%", left: "82%" },
    { top: "35%", left: "69%" },
    { top: "35%", left: "56%" },
    { top: "35%", left: "43%" },
    { top: "35%", left: "30%" },
];

document.querySelector(".question_box h2").innerText = questions[currentQuestionIndex].question;

document.querySelector(".submit-btn").addEventListener("click", function () {
    const userAnswer = document.querySelector(".answer-input").value.trim().toLowerCase();

    if (userAnswer === questions[currentQuestionIndex].answer) {
        moveCharacterToNextCoin();
        updateCoinCounter();

        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            document.querySelector(".question_box h2").innerText = questions[currentQuestionIndex].question;
            document.querySelector(".answer-input").value = "";
        } else {
            checkAllCoinsCollected();
        }
    } else {
        wrongAnswersCount++;
        removeHeart();

        if (wrongAnswersCount >= maxLives) {
            alert("Game Over! You've lost all your lives.");
            location.reload();
        } else {
            alert(`Incorrect! You have ${maxLives - wrongAnswersCount} lives left.`);
        }
    }
});

function removeHeart() {
    if (hearts[wrongAnswersCount - 1]) {
        hearts[wrongAnswersCount - 1].style.display = "none";
    }
}

function moveCharacterToNextCoin() {
    if (step < path.length) {
        kingElement.style.top = path[step].top;
        kingElement.style.left = path[step].left;

        if (coins[step]) {
            coins[step].style.display = "none";
        }

        step++;
    }
}

function updateCoinCounter() {
    currentCoinCount++;
    coinCounterElement.innerText = currentCoinCount;
}

function checkAllCoinsCollected() {
    if (currentCoinCount === path.length) {
        const modal = document.getElementById("congrats-modal");
        modal.style.display = "flex";

        document.getElementById("close-modal-btn").addEventListener("click", function () {
            modal.style.display = "none";
            resetGame();
        });
    }
}

function resetGame() {
    wrongAnswersCount = 0;
    currentCoinCount = 0;
    step = 0;
    currentQuestionIndex = 0;
    kingElement.style.top = path[0].top;
    kingElement.style.left = path[0].left;
    document.querySelector(".question_box h2").innerText = questions[currentQuestionIndex].question;
    coinCounterElement.innerText = currentCoinCount;

    hearts.forEach(heart => {
        heart.style.display = "block";
    });

    coins.forEach(coin => {
        coin.style.display = "block";
    });

    document.querySelector(".answer-input").value = "";
}

document.addEventListener("DOMContentLoaded", () => {
    const openPopup = document.getElementById("openPopup");
    const videoModal = document.getElementById("videoModal");
    const closeBtn = document.querySelector(".close");
    const videoFrame = document.getElementById("videoFrame");

    openPopup.addEventListener("click", () => {
        videoFrame.src = "https://www.youtube.com/embed/dGiQaabX3_o";
        videoModal.classList.add("show");
        videoModal.style.display = "block";
        videoModal.setAttribute("aria-hidden", "false");
    });

    closeBtn.addEventListener("click", () => {
        closeModal();
    });

    window.addEventListener("click", (e) => {
        if (e.target === videoModal) {
            closeModal();
        }
    });

    function closeModal() {
        videoModal.classList.remove("show");
        videoModal.style.display = "none";
        videoFrame.src = "";
        videoModal.setAttribute("aria-hidden", "true");
    }

    const scrollableContainer = document.querySelector(".scrollable");
    const textToRead = `
        1. BC (before Christ) refers to the time before the birth of Jesus Christ, and AD (Anno Domini) means "in the year of Lord," referring to the time after Christ's birth.
        2. In modern history, BC is often replaced by BCE (Before Common Era), and AD is replaced by CE (Common Era) to make the timeline more inclusive.
        3. Human history is divided into ages like the stone age, bronze age, and iron age based on the materials humans used for making tools and weapons.
        4. Manuscripts are handwritten records from the past, written on materials like palm leaves or birch bark. They are a crucial source of historical information.
        5. Inscriptions are writings engraved on hard surfaces such as stone or metal. They provide valuable insights into ancient rulers, their achievements, and events.
        6. Archaeology is the study of ancient sites, artifacts, and monuments that have been left behind. It helps us discover buried cities, temples, and human settlements.
        7. The script of the Indus Valley civilization has not yet been deciphered, and it remains one of history's greatest unsolved mysteries.
        8. Ancient coins are an important source of information about the economy, rulers, and trade of past civilizations. They also give insights into ancient metallurgy.
        9. Before writing systems were developed, knowledge and stories were passed down orally from generation to generation, which is a key source of early history.
        10. Chronology is the arrangement of events in the order they happened. Creating a timeline helps historians understand how different events are related to each other.
        11. Carbon dating is a scientific method used to determine the age of ancient objects, particularly organic materials like bones or wood, by measuring the decay of carbon isotopes.
        12. Historians rely on both written documents (like manuscripts and inscriptions) and non-written sources (like artifacts and oral traditions) to reconstruct the past.
        13. Geologists study the physical features of the earth, like the soil, stones, hills, mountains, rivers, seas, oceans, and other such parts of the Earth.
        14. Accounts written by ancient travelers, such as the Chinese pilgrim Xuanzang or the Moroccan traveler Ibn Battuta, provide first-hand information about different regions.
        15. Ancient Indian texts like Puranas and the Vedas contain a wealth of information about early religious practices16. Prehistoric rock paintings, such as those found in Bhimbetka (India), depict scenesfrom the daily life of early humans and give us insights into their culture.
        17. The inscriptions on the famous Sanchi Stupa in India are an important source of information about ancient Buddhist practices and Emperor Ashoka's reign.
        18. Epigraphy is the study of inscriptions. It helps historians understand the language, culture, and political history of ancient societies.
        19. Paleontology is the study of fossils, which helps scientists understand the early forms of life on Earth and how species evolved over millions of years.
        20. Anthropologists study human societies and cultures from the oldest time to the present day.
    `;

    scrollableContainer.scrollTop = scrollableContainer.scrollHeight;

    function speakText(text) {
        let speech = new SpeechSynthesisUtterance(text);
        speech.lang = "en-US";
        speech.rate = 1.0;
        speech.volume = 1;
        speech.pitch = 1;

        window.speechSynthesis.speak(speech);
    }

    let speechState = 0; // 0: stopped, 1: playing, 2: paused
    const toggleSpeechButton = document.getElementById("toggleSpeech");

    toggleSpeechButton.addEventListener('click', function() {
        if (speechState === 0) { // stopped
            speakText(textToRead);
            speechState = 1;
        } else if (speechState === 1) { // playing
            window.speechSynthesis.pause();
            speechState = 2;
        } else if (speechState === 2) { // paused
            window.speechSynthesis.resume();
            speechState = 1;
        }
    });

    window.speechSynthesis.onend = function() {
        speechState = 0; // Reset state when speech finishes
    };

    if (!('speechSynthesis' in window)) {
        alert("Sorry, your browser doesn't support speech synthesis.");
    }
});