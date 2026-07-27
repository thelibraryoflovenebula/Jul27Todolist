const studyItems = document.querySelectorAll("#studyList li");
const storageKey = "assignment5StudyProgress";

const savedProgress =
    JSON.parse(localStorage.getItem(storageKey)) || [];

for (let i = 0; i < studyItems.length; i++) {
    const studyItem = studyItems[i];
    const checkbox = studyItem.querySelector('input[type="checkbox"]');

    const notesBox = document.createElement("textarea");
    notesBox.classList.add("notes");
    notesBox.placeholder = "Write your notes for this topic here...";

    studyItem.appendChild(notesBox);

    if (savedProgress[i]) {
        checkbox.checked = savedProgress[i].completed || false;
        notesBox.value = savedProgress[i].notes || "";
    }

    // Apply green text when the page initially loads
    updateCompletedStyle(studyItem, checkbox);

    checkbox.addEventListener("change", function () {
        updateCompletedStyle(studyItem, checkbox);
        saveProgress();
    });

    notesBox.addEventListener("input", saveProgress);
}

function updateCompletedStyle(studyItem, checkbox) {
    if (checkbox.checked) {
        studyItem.classList.add("completed");
    } else {
        studyItem.classList.remove("completed");
    }
}

function saveProgress() {
    const currentProgress = [];

    for (let i = 0; i < studyItems.length; i++) {
        const checkbox =
            studyItems[i].querySelector('input[type="checkbox"]');

        const notesBox =
            studyItems[i].querySelector(".notes");

        currentProgress.push({
            completed: checkbox.checked,
            notes: notesBox.value
        });
    }

    localStorage.setItem(
        storageKey,
        JSON.stringify(currentProgress)
    );
}