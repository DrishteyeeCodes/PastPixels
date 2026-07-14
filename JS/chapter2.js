document.addEventListener("DOMContentLoaded", () => {
    const character = document.getElementById("character");
    const gameContainer = document.querySelector(".game-container");
    const trees = document.querySelectorAll("[id^='tree']"); // Select all trees
    const questionBox = document.querySelector(".question-box h2");
    const answerInput = document.querySelector(".answer-input");
    const submitBtn = document.querySelector(".submit-btn");
    const popup = document.getElementById("popup"); // Custom popup element
    const popupContent = document.getElementById("popup-content"); // Content area inside the popup
    const closePopupBtn = document.getElementById("close-popup"); // Close button for the popup

    let charX = 100; // Starting X-coordinate
    let charY = 100; // Starting Y-coordinate

    // Text associated with each tree
    const treeMessages = {
        tree1: `
            1. <strong>Defining India and Its Early Identity:</strong> <br>
            - India is an ancient land with a strong cultural and spiritual unity.<br>
            - The modern India we know today is a well-defined nation, but its boundaries and names have changed over centuries.<br>
            - The Indian Subcontinent includes regions that were historically part of India but are now separate nations (Pakistan, Bangladesh, parts of Afghanistan).
        `,
        tree5:` 2.<strong> Ancient Names of India</strong><br>
        - The Ṛig Veda refers to northwest India as "Sapta Sindhava" (Land of Seven Rivers).<br>
        - The Mahabharata mentions Bhāratavarṣha and Jambudvīpa to describe the entire subcontinent.<br>
        - The name 'Bhārata' comes from the Bharata clan, a significant group in Vedic history.<br>
        - The Vishnu Purana defines Bharata as the land between the ocean in the south and the Himalayas in the north.<br>
        - Emperor Ashoka (250 BCE) used Jambudvīpa to describe his empire.<br>
    ` ,
        tree3:` 4. <strong>India in Historical Literature</strong><br>
        - The Mahabharata lists many ancient regions that correspond to modern states (e.g., Kashmira for Kashmir, Kurukṣhetra for Haryana).<br>
        - Tamil literature from 2,000 years ago describes India’s geography, mentioning Cape Kumari (Kanyakumari) and the Himalayas.<br>
        - The Indian Constitution (1950) officially refers to the country as "India, that is Bharat"<br>
        `,
        tree4: `<strong> Foreign Travelers and Their Impact</strong><br>
        - Many travelers visited India for trade, religion, and knowledge.<br>
        - Chinese traveler Xuanzang (7th century CE) studied and translated Buddhist texts from Sanskrit to Chinese.<br>
        - Foreign influence led to multiple names for India, reflecting its rich cultural interactions.<br>
`,
        tree2: `<strong> Foreign Names for India</strong><br>
   - Persians (6th century BCE):Called India Hind, Hidu, Hindu (from Sindhu).<br>
   - Greeks: Adapted the name to 'Indoi' or 'Indike' (dropping H).<br>
   - Chinese: Used 'Yintu', 'Yindu' and sometimes 'Tianzhu' (meaning heavenly master).<br>
   - Latin (Romans): Used the term India.<br>
   - Persian and Arabic Influence: Led to the term Hindustān (first recorded 1,800 years ago).<br>
   - European Influence: French used Inde, English used 'India'.<br>`,
    };
    

    const checkCollision = () => {
        const charRect = character.getBoundingClientRect();
    
        trees.forEach(tree => {
            const treeRect = tree.getBoundingClientRect();
    
            if (
                charRect.x < treeRect.x + treeRect.width &&
                charRect.x + charRect.width > treeRect.x &&
                charRect.y < treeRect.y + treeRect.height &&
                charRect.y + charRect.height > treeRect.y
            ) {
                // Show popup with the associated message
                popupContent.innerHTML = treeMessages[tree.id];
                popup.style.display = "block"; // Ensure it's visible
                setTimeout(() => popup.classList.add("show"), 10); // Add the transition class after a slight delay
            }
        });
    };
    
    

    // Function to move the character
    const moveCharacter = (event) => {
        const step = 10;

        // Prevent page scrolling for arrow keys
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
            event.preventDefault();
        }

        if (event.key === "ArrowUp") charY = Math.max(0, charY - step);
        if (event.key === "ArrowDown") charY = Math.min(gameContainer.offsetHeight - 40, charY + step);
        if (event.key === "ArrowLeft") charX = Math.max(0, charX - step);
        if (event.key === "ArrowRight") charX = Math.min(gameContainer.offsetWidth - 40, charX + step);

        character.style.top = charY + "px";
        character.style.left = charX + "px";

        // Scroll the game container to keep the character in view
        gameContainer.scrollTop = charY - gameContainer.clientHeight / 2;
        gameContainer.scrollLeft = charX - gameContainer.clientWidth / 2;

        // Check for collision after the character moves
        checkCollision();
    };

    // Add event listener for keyboard input
    document.addEventListener("keydown", moveCharacter);

    closePopupBtn.addEventListener("click", () => {
        popup.classList.remove("show"); // Remove the transition class
    
        // Delay hiding the popup until the transition completes
        setTimeout(() => {
            popup.style.display = "none";
        }, 400); // The timeout matches the duration of the transition (0.4s)
    });
    

    // Display questions functionality remains as-is
    const questions = [
        { question: "What is the ancient name of India mentioned in the Vishnu Purana?", answer: "bharata" },
        { question: "Which ancient text first referred to the Indian subcontinent as Sapta Sindhava?", answer: "rig Veda" },
        { question: "Which foreign traveler translated Sanskrit Buddhist texts into Chinese?", answer: "xuanzang" },
        { question: "Which Persian term for India was later adapted by Greeks as Indoi?", answer:"hindu" }
    ];
    let currentQuestionIndex = 0;

    const displayQuestion = () => {
        questionBox.textContent = `${currentQuestionIndex + 1}. ${questions[currentQuestionIndex].question}`;
    };

    const validateAnswer = () => {
        const userAnswer = answerInput.value.trim().toLowerCase();
        const correctAnswer = questions[currentQuestionIndex].answer.toLowerCase();

        if (userAnswer === correctAnswer) {
            popupContent.textContent = "Correct Answer!";
            popup.style.display = "block";
            answerInput.value = "";
            currentQuestionIndex++;

            if (currentQuestionIndex < questions.length) {
                displayQuestion();
            } else {
                questionBox.textContent = "Congratulations! You have answered all questions!";
                answerInput.disabled = true;
                submitBtn.disabled = true;
            }
        } else {
            popupContent.textContent = "Incorrect answer. Try again!";
            popup.style.display = "block";
        }
    };

    submitBtn.addEventListener("click", validateAnswer);
    displayQuestion();
});

// Reference to the audio element
const audio = document.getElementById('audio');

// Reference to the button
const playButton = document.getElementById('playButton');

// Add a click event to toggle play/pause
playButton.addEventListener('click', function() {
  if (audio.paused) {
    audio.play();
    playButton.textContent = "Pause Audio"; // Change button text to "Pause"
  } else {
    audio.pause();
    playButton.textContent = "Play Audio"; // Change button text to "Play"
  }
});