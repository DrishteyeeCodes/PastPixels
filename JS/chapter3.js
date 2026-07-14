const questions = [
    { question: "1.Which metals did the Harappans use for making tools?", answer: "copper,bronze" },
    { question: "2.What major environmental change led to the decline of the Harappan civilization? ", answer: "climate change" },
    { question: "3.Which structure in Mohenjo-daro was likely used for ritual bathing?", answer: "great bath" },
    { question: "4.What system did Harappans use for water management?", answer: "wells, drainage" },
    { question: "5.What materials did Harappans trade with Mesopotamia?" ,answer: "cotton, beads, timber"}, 
    { question: "6.Which famous bronze figurine represents Harappan art?", answer: "dancing girl" },
    { question: "7.Which Harappan site had a dockyard for maritime trade?", answer: "lothal" },
    { question: "8.Which crop was first cultivated by the Harappans for textiles?", answer: "cotton" },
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
    { top: "70%", left: "80%" },
    { top: "56%", left: "70%" },
    { top: "52%", left: "60%" },
    { top: "51%", left: "50%" },
    { top: "52%", left: "38%" },
    { top: "35%", left: "38%" },
    { top: "17%", left: "38%" },
    { top: "2%", left: "38%" },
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
        videoFrame.src = "https://www.youtube.com/embed/rlONwxT9Nlc";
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

    const scrollableContainer = document.querySelector('.scrollable');
    const textToRead = 
    `   Hii there!!
        Let's go on a quest to figure out how the civilization began. 
        1. The Indus Saraswati, Harappan, civilization was one of the oldest in the world, flourishing from 2600 to 1900 BCE. 
        2. Harappan cities were well-planned, with wide streets, drainage systems, and fortifications. 
        3. Harappans used uniformly sized bricks, indicating centralized planning and advanced engineering. 
        4. Mohenjo-daro had a great bath, possibly used for ritualistic or elite bathing. 
        5. The civilization marks India's first urbanization, with cities like Harappa, Mohenjo-daro, Dholavira, and Rakhigdi. 
        6. There is no evidence of kings, armies, or large-scale wars, suggesting a peaceful society. 
        7. Harappans had covered drainage systems in every house, connected to laths, and in every house, connected to laths. 
        8. The civilization had extensive trade with Mesopotamia, Oman, and Persia, exchanging goods like cotton, beads, and timber. 
        9. Harappans were the first in Eurasia to grow cotton and weave it into cloth. 
        10. They had a script, found on thousands of seals, but it remains undeciphered. 
        11. Lothal, in Gujarat, had a massive dockyard, proving their expertise in maritime trade. 
        12. Harappan seals often depict unicorn-like animals and deities, whose meanings are still unknown. 
        13. Many Harappan cities were built along the Saraswati river, which later dried up. 
        14. Harappan cities had hundreds of wells, ensuring easy access to water. 
        15. They were skilled in metallurgy, working with copper, bronze, and beads. 
        16. A famous bronze figurine from Mohenjo-daro, the Dancing Girl, shows that dance was part of their culture. 
        17. No evidence of large-scale warfare has been found, indicating a cooperative civilization. 
        18. The civilization declined around 1900 BCE, likely due to climate change and the drying up of rivers. 
        19. Harappans domesticated cattle, goats and camels and also practiced fishing. 
        20. Many Harappans traditions, traditions in agriculture, crafts, and town planning influenced later India civilizations.`;
        
    

    scrollableContainer.scrollTop = scrollableContainer.scrollHeight;

    function speakText(text) {
        let speech = new SpeechSynthesisUtterance(text);
        speech.lang = "en-US";
        speech.rate = 1.0;
        speech.volume = 1;
        speech.pitch = 1;

        window.speechSynthesis.speak(speech);
    }

    let speechState = 0;
    const toggleSpeechButton = document.getElementById("toggleSpeech");

    toggleSpeechButton.addEventListener('click', function() {
        if (speechState === 0) {
            speakText(textToRead);
            speechState = 1;
        } else if (speechState === 1) {
            window.speechSynthesis.pause();
            speechState = 2;
        } else if (speechState === 2) {
            window.speechSynthesis.resume();
            speechState = 1;
        }
    });

    window.speechSynthesis.onend = function() {
        speechState = 0;
    };

    if (!('speechSynthesis' in window)) {
        alert("Sorry, your browser doesn't support speech synthesis.");
    }
});