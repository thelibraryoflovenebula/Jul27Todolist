const studyItems = document.querySelectorAll("#studyList li");
const storageKey = "assignment5StudyProgress";

const savedProgress =
    JSON.parse(localStorage.getItem(storageKey)) || [];

for (let i = 0; i < studyItems.length; i++) {
    const studyItem = studyItems[i];
    const checkbox = studyItem.querySelector('input[type="checkbox"]');

    const notesBox = document.createElement("textarea");
    notesBox.classList.add("notes");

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

// ==========================================
// WEEK 11 CHECKLIST
// ==========================================

const week11Items = document.querySelectorAll(
    "#todoList li, #quickList li"
);

const week11StorageKey = "week11ChecklistProgress";

const savedWeek11Progress =
    JSON.parse(localStorage.getItem(week11StorageKey)) || [];

// Load saved checklist states
for (let i = 0; i < week11Items.length; i++) {
    const item = week11Items[i];
    const checkbox = item.querySelector('input[type="checkbox"]');

    if (savedWeek11Progress[i] !== undefined) {
        checkbox.checked = savedWeek11Progress[i];
    }

    updateWeek11Style(item, checkbox);

    checkbox.addEventListener("change", function () {
        updateWeek11Style(item, checkbox);
        saveWeek11Progress();
    });
}

function updateWeek11Style(item, checkbox) {
    if (checkbox.checked) {
        item.classList.add("completed");
    } else {
        item.classList.remove("completed");
    }
}

function saveWeek11Progress() {
    const currentProgress = [];

    for (let i = 0; i < week11Items.length; i++) {
        const checkbox =
            week11Items[i].querySelector('input[type="checkbox"]');

        currentProgress.push(checkbox.checked);
    }

    localStorage.setItem(
        week11StorageKey,
        JSON.stringify(currentProgress)
    );
}


// ==========================================
// CALENDAR DATES AND EVENTS
// ==========================================

const calendarDates = document.querySelectorAll(".calendar-date");
const calendarEvents = document.querySelectorAll(".calendar-event");

const calendarDatesStorageKey = "completedCalendarDates";
const calendarEventsStorageKey = "completedCalendarEvents";

const savedCalendarDates =
    JSON.parse(localStorage.getItem(calendarDatesStorageKey)) || [];

const savedCalendarEvents =
    JSON.parse(localStorage.getItem(calendarEventsStorageKey)) || [];


// LOAD AND CLICK CALENDAR DATES
for (let i = 0; i < calendarDates.length; i++) {
    const calendarDate = calendarDates[i];

    if (savedCalendarDates[i] === true) {
        calendarDate.classList.add("completed-date");
    }

    calendarDate.addEventListener("click", function () {
        calendarDate.classList.toggle("completed-date");
        saveCalendarDates();
    });
}


// LOAD AND CLICK CALENDAR EVENTS
for (let i = 0; i < calendarEvents.length; i++) {
    const calendarEvent = calendarEvents[i];

    if (savedCalendarEvents[i] === true) {
        calendarEvent.classList.add("completed-event");
    }

    calendarEvent.addEventListener("click", function () {
        calendarEvent.classList.toggle("completed-event");
        saveCalendarEvents();
    });
}


function saveCalendarDates() {
    const currentCalendarDates = [];

    for (let i = 0; i < calendarDates.length; i++) {
        currentCalendarDates.push(
            calendarDates[i].classList.contains("completed-date")
        );
    }

    localStorage.setItem(
        calendarDatesStorageKey,
        JSON.stringify(currentCalendarDates)
    );
}


function saveCalendarEvents() {
    const currentCalendarEvents = [];

    for (let i = 0; i < calendarEvents.length; i++) {
        currentCalendarEvents.push(
            calendarEvents[i].classList.contains("completed-event")
        );
    }

    localStorage.setItem(
        calendarEventsStorageKey,
        JSON.stringify(currentCalendarEvents)
    );
}