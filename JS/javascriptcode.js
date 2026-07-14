const chapters = {
    6: [
        "Theme B:Tapestry of the past",
        "\u00A0\u00A0\u00A0 4. The Beginnings of Human History", 
        "\u00A0\u00A0\u00A0 5. India,That is Bharat", 
        "\u00A0\u00A0\u00A0 6. The Beginnings of Indian Civilisation", 
    ],
    7: [
        "Introduction: Tracing Changes through a Thousand Years", 
        "Kings and Kingdoms", 
        "Delhi: 12th to 15th Century", 
        "Mughals: (16th to 17th century)",
        "Tribes, Nomads, and Settled Communities",
        "Devotional Paths to the Divine",
        "The Making of Regional Cultures",
        "Eighteenth Century Political Formations"
    ],
    8: [
        "Introduction: How, When, and Where", 
        "From Trade to Territory", 
        "Ruling the Countryside", 
        "Tribals, Dikus, and the Vision of a Golden Age",
        "When People Revolt",
        "Civilizing the Native and Educating the Nation",
        "Women, Caste, and Reform",
        "The Making of the National Movement: 1870s to 1947"
    ],
};

let selectedClass = null;

function showChapters(classNumber) {
    selectedClass = classNumber;
    let chapterList = document.getElementById("chapterList");
    
    chapterList.innerHTML = '<option selected disabled>Choose a Chapter</option>';
    
    chapters[classNumber].forEach(chapter => {
        let option = document.createElement("option");
        option.textContent = chapter;
        option.value = chapter;
        chapterList.appendChild(option);
    });
}

function proceedToChapter() {
    let chapterList = document.getElementById("chapterList");
    let selectedChapter = chapterList.value;

    // Check if the user has selected a valid chapter
    if (selectedChapter === "" || selectedChapter === "Choose a Chapter") {
        alert("Please select a chapter before proceeding!");
        return;
    }

    // Redirect based on the selected chapter
    if (selectedChapter ==="\u00A0\u00A0\u00A0 4. The Beginnings of Human History") {
        window.location.href = "new.html"; // Replace with your correct page
    } else if (selectedChapter === "\u00A0\u00A0\u00A0 5. India,That is Bharat") {
        window.location.href = "chapter2.html"; // Replace with your correct page
    }else if(selectedChapter==="\u00A0\u00A0\u00A0 6. The Beginnings of Indian Civilisation"){
        window.location.href = "chapter3.html"
    }
    else {
        // Handle other chapters or give a message if necessary
        alert("You selected: " + selectedChapter);
    }
}
