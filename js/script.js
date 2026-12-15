/*
  CAFE COLLECTOR
  Final Project JavaScript
  Follows the Milestone 3 JavaScript Development Plan
*/

// ========================================
// 1. APPLICATION DATA AND VARIABLES
// ========================================

const STORAGE_KEYS = {
  saved: "cafeCollectorSaved",
  notes: "cafeCollectorNotes"
};

const MAX_NOTE_LENGTH = 200;

// Array of cafe objects (filled from the cafe cards at startup).
// Each object holds: id, name, description, drinks, price,
// popularity, saved status, like status and personal note.
let cafes = [];

// Saved cafe IDs and personal notes are kept in Local Storage.
let savedCafes = [];
let cafeNotes = {};

// Current filter selections.
let selectedDrinks = [];
let selectedPrice = "all";
let selectedPopularity = "all";

// ========================================
// 2. SELECTING DOM ELEMENTS
// ========================================

const cafeGrid = document.querySelector("#cafe-grid");
const savedGrid = document.querySelector("#saved-grid");

const cafeCards = document.querySelectorAll("#cafe-grid .cafe-card");

const drinkCheckboxes = document.querySelectorAll(".drink-button");
const priceFilter = document.querySelector("#price-filter");
const popularityFilter = document.querySelector("#popularity-filter");

const clearFiltersButton = document.querySelector("#clear-filters");
const resetFiltersButton = document.querySelector("#reset-filters");
const emptyClearFiltersButton = document.querySelector("#empty-clear-filters");

const clearSavedButton = document.querySelector("#clear-saved");
const resetAllDataButton = document.querySelector("#reset-all-data");

const savedCount = document.querySelector("#saved-count");
const emptySavedMessage = document.querySelector("#empty-saved");
const emptyResultsMessage = document.querySelector("#empty-results");
const filterFeedback = document.querySelector("#filter-feedback");

// ========================================
// 3. BUILD THE CAFE OBJECTS
// ========================================

function buildCafeObjects() {
  cafes = Array.from(cafeCards).map(card => {
    const heading = card.querySelector("h2, h3");
    const description = card.querySelector(".cafe-description, p");

    return {
      id: card.dataset.id,
      name: heading ? heading.textContent.trim() : card.dataset.id,
      description: description ? description.textContent.trim() : "",
      drinks: card.dataset.drinks ? card.dataset.drinks.split(" ") : [],
      price: card.dataset.price,
      popularity: Number(card.dataset.popularity),
      saved: false,
      liked: false,
      note: "",
      element: card
    };
  });
}

function getCafe(cafeId) {
  return cafes.find(cafe => cafe.id === cafeId);
}

// ========================================
// 4. STATUS MESSAGES
// ========================================

function getStatusElement() {
  let status = document.querySelector("#status-message");

  if (!status) {
    status = document.createElement("p");
    status.id = "status-message";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    document.body.prepend(status);
  }

  return status;
}

function showStatus(message) {
  getStatusElement().textContent = message;
}

// ========================================
// 5. LOCAL STORAGE MANAGEMENT
// ========================================

function loadFromStorage(key, fallback) {
  try {
    const storedData = localStorage.getItem(key);

    if (storedData === null) {
      return fallback;
    }

    return JSON.parse(storedData);
  } catch (error) {
    console.error("Could not read saved data:", error);
    return fallback;
  }
}

function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Could not save data:", error);
    showStatus("Your changes could not be saved in this browser.");
    return false;
  }
}

// Save the saved cafe IDs and the notes.
function saveApplicationData() {
  savedCafes = cafes.filter(cafe => cafe.saved).map(cafe => cafe.id);

  cafeNotes = {};
  cafes.forEach(cafe => {
    if (cafe.note) {
      cafeNotes[cafe.id] = cafe.note;
    }
  });

  saveToStorage(STORAGE_KEYS.saved, savedCafes);
  saveToStorage(STORAGE_KEYS.notes, cafeNotes);
}

// Restore the saved cafe IDs and the notes.
function restoreApplicationData() {
  savedCafes = loadFromStorage(STORAGE_KEYS.saved, []);
  cafeNotes = loadFromStorage(STORAGE_KEYS.notes, {});

  // If stored data is missing or invalid, start with empty data.
  if (!Array.isArray(savedCafes)) {
    savedCafes = [];
  }

  if (
    cafeNotes === null ||
    typeof cafeNotes !== "object" ||
    Array.isArray(cafeNotes)
  ) {
    cafeNotes = {};
  }

  // Restore the current state into the cafe objects.
  cafes.forEach(cafe => {
    cafe.saved = savedCafes.includes(cafe.id);

    const storedNote = cafeNotes[cafe.id];
    cafe.note = typeof storedNote === "string" ? storedNote : "";
  });
}

// ========================================
// 6. APPLICATION STARTUP
// ========================================

function initializeApp() {
  buildCafeObjects();
  restoreApplicationData();

  // Update the saved/like/note state of every cafe card.
  cafes.forEach(cafe => updateCafeCard(cafe.element));

  // Display the saved collection, counter and empty message.
  renderSavedCafes();

  // Display the initial cafe collection.
  applyFilters();
}

// ========================================
// 7. UPDATE CAFE CARD APPEARANCE
// ========================================

function updateCafeCard(card) {
  const cafe = getCafe(card.dataset.id);

  if (!cafe) {
    return;
  }

  // Save buttons (heart button and text button).
  card.querySelectorAll(".save-button, .save-text-button").forEach(button => {
    button.setAttribute("aria-pressed", String(cafe.saved));

    if (button.classList.contains("save-button")) {
      button.textContent = cafe.saved ? "♥" : "♡";
    } else {
      button.textContent = cafe.saved ? "Saved ♥" : "Save café ♡";
    }
  });

  // Like button.
  const likeButton = card.querySelector(".like-button");

  if (likeButton) {
    likeButton.textContent = cafe.liked ? "Liked ♥" : "Like ♡";
    likeButton.setAttribute("aria-pressed", String(cafe.liked));
  }

  // Personal note.
  const noteForm = card.querySelector(".note-form");
  const savedNote = card.querySelector(".saved-note");
  const noteText = card.querySelector(".note-text");
  const textarea = card.querySelector("textarea");
  const noteToggle = card.querySelector(".note-toggle-button");

  if (cafe.note) {
    if (noteText) {
      noteText.textContent = cafe.note;
    }
    if (savedNote) {
      savedNote.classList.remove("hidden");
    }
    if (noteForm) {
      noteForm.classList.add("hidden");
    }
  } else {
    if (savedNote) {
      savedNote.classList.add("hidden");
    }
    // Only clear the textarea when the form is closed,
    // so a note that is being typed is not erased.
    if (textarea && noteForm && noteForm.classList.contains("hidden")) {
      textarea.value = "";
    }
  }

  if (noteToggle) {
    noteToggle.textContent = cafe.note ? "Edit note" : "Add note";
  }
}

// Update the original card and its copy in the saved collection.
function updateAllMatchingCards(cafeId) {
  document.querySelectorAll(".cafe-card").forEach(card => {
    if (card.dataset.id === cafeId) {
      updateCafeCard(card);
    }
  });
}

// ========================================
// 8. DRINK, PRICE AND POPULARITY FILTERS
// ========================================

function applyFilters() {
  // Read the selected drinks.
  selectedDrinks = Array.from(drinkCheckboxes)
    .filter(checkbox => checkbox.checked)
    .map(checkbox => checkbox.value);

  // Read the price and popularity filters.
  selectedPrice = priceFilter.value;
  selectedPopularity = popularityFilter.value;

  let visibleCount = 0;

  cafes.forEach(cafe => {
    // If no drinks are selected, every cafe matches.
    // Otherwise the cafe must offer at least ONE selected drink.
    const matchesDrinks =
      selectedDrinks.length === 0 ||
      selectedDrinks.some(drink => cafe.drinks.includes(drink));

    // If "All prices" is selected, do not filter by price.
    const matchesPrice =
      selectedPrice === "all" || cafe.price === selectedPrice;

    // The cafe must meet or exceed the selected popularity.
    const matchesPopularity =
      selectedPopularity === "all" ||
      cafe.popularity >= Number(selectedPopularity);

    // All active filters are combined.
    const shouldDisplay = matchesDrinks && matchesPrice && matchesPopularity;

    cafe.element.classList.toggle("hidden", !shouldDisplay);

    if (shouldDisplay) {
      visibleCount++;
    }
  });

  // Update the filter feedback message.
  if (filterFeedback) {
    filterFeedback.textContent =
      `Showing ${visibleCount} of ${cafes.length} cafés.`;
  }

  // Display the empty results message when nothing matches.
  if (emptyResultsMessage) {
    emptyResultsMessage.classList.toggle("hidden", visibleCount !== 0);
  }
}

// ========================================
// 9. CLEARING AND RESETTING FILTERS
// ========================================

// Clear the drink filters only.
function clearDrinkFilters() {
  drinkCheckboxes.forEach(checkbox => {
    checkbox.checked = false;
  });

  applyFilters();
}

// Reset every filter.
function resetAllFilters() {
  drinkCheckboxes.forEach(checkbox => {
    checkbox.checked = false;
  });

  priceFilter.value = "all";
  popularityFilter.value = "all";

  applyFilters();
}

// ========================================
// 10. SAVE AND UNSAVE CAFES
// ========================================

function toggleSavedCafe(cafeId) {
  const cafe = getCafe(cafeId);

  if (!cafe) {
    return;
  }

  // Add the cafe if it is not saved, remove it if it is.
  cafe.saved = !cafe.saved;

  saveApplicationData();
  updateAllMatchingCards(cafeId);
  renderSavedCafes();
}

// ========================================
// 11. LIKE FUNCTIONALITY
// ========================================

function toggleLike(cafeId) {
  const cafe = getCafe(cafeId);

  if (!cafe) {
    return;
  }

  cafe.liked = !cafe.liked;

  // Update the button on the original card and the saved copy.
  updateAllMatchingCards(cafeId);
  renderSavedCafes();
}

// ========================================
// 12. ADDING A PERSONAL NOTE
// ========================================

// Open or close the note form.
function toggleNoteForm(card) {
  const cafe = getCafe(card.dataset.id);
  const noteForm = card.querySelector(".note-form");

  if (!cafe || !noteForm) {
    return;
  }

  const textarea = noteForm.querySelector("textarea");
  const feedback = noteForm.querySelector(".note-feedback");
  const wasHidden = noteForm.classList.contains("hidden");

  noteForm.classList.toggle("hidden");

  if (feedback) {
    feedback.textContent = "";
  }

  // When opening, show the existing note so it can be edited.
  if (wasHidden && textarea) {
    textarea.value = cafe.note;
    textarea.focus();
  }
}

function addNote(form) {
  const card = form.closest(".cafe-card");
  const cafe = getCafe(card.dataset.id);
  const textarea = form.querySelector("textarea");
  const feedback = form.querySelector(".note-feedback");

  // Remove unnecessary spaces from the beginning and end.
  const note = textarea.value.trim();

  // The note cannot be empty.
  if (note.length === 0) {
    feedback.textContent = "Please write a note before saving.";
    return;
  }

  // The note cannot exceed 200 characters.
  if (note.length > MAX_NOTE_LENGTH) {
    feedback.textContent =
      `Your note cannot exceed ${MAX_NOTE_LENGTH} characters ` +
      `(currently ${note.length}).`;
    return;
  }

  // Associate the note with the cafe and save it.
  cafe.note = note;
  feedback.textContent = "";

  saveApplicationData();
  updateAllMatchingCards(cafe.id);
  renderSavedCafes();

  // The form closes after saving, so confirm in the status area.
  showStatus("Your note has been saved.");
}

// ========================================
// 13. DELETING A PERSONAL NOTE
// ========================================

function deleteNote(cafeId) {
  const cafe = getCafe(cafeId);

  if (!cafe) {
    return;
  }

  // Remove the note only. Saved and liked status stay unchanged.
  cafe.note = "";

  saveApplicationData();
  updateAllMatchingCards(cafeId);
  renderSavedCafes();

  showStatus("Your note has been deleted.");
}

// ========================================
// 14. DISPLAYING THE SAVED COLLECTION
// ========================================

function renderSavedCafes() {
  // Clear the existing content of the saved collection.
  savedGrid.innerHTML = "";

  // Loop through the saved cafes.
  const savedList = cafes.filter(cafe => cafe.saved);

  savedList.forEach(cafe => {
    // Create a saved card from the cafe's card.
    const savedCard = cafe.element.cloneNode(true);

    // The copy must never inherit the "hidden" class from a filtered card.
    savedCard.classList.remove("hidden");

    // Give the copied textarea and label unique matching IDs.
    savedCard.querySelectorAll("textarea[id]").forEach(textarea => {
      const oldId = textarea.id;
      const newId = `${oldId}-saved`;
      textarea.id = newId;

      const label = savedCard.querySelector(`label[for="${oldId}"]`);
      if (label) {
        label.setAttribute("for", newId);
      }
    });

    // Remove leftover validation text from the copy.
    savedCard.querySelectorAll(".note-feedback").forEach(item => {
      item.textContent = "";
    });

    // The copy includes its Save, Like and Note controls.
    updateCafeCard(savedCard);
    savedGrid.appendChild(savedCard);
  });

  // Update the counter.
  const count = savedList.length;
  savedCount.textContent = `${count} saved ${count === 1 ? "café" : "cafés"}`;

  // Show the empty message only when nothing is saved.
  emptySavedMessage.classList.toggle("hidden", count !== 0);
}

// ========================================
// 15. CLEARING SAVED CAFES
// ========================================

function clearSavedCafes() {
  cafes.forEach(cafe => {
    cafe.saved = false;
  });

  savedCafes = [];

  // Clear the saved cafes data from Local Storage.
  try {
    localStorage.removeItem(STORAGE_KEYS.saved);
  } catch (error) {
    console.error("Could not clear saved cafes:", error);
  }

  // Update all Save buttons to the unsaved state.
  cafes.forEach(cafe => updateCafeCard(cafe.element));

  // Update the saved collection, counter and empty message.
  renderSavedCafes();

  // Notes and like statuses stay unchanged.
  showStatus("Saved cafés cleared. Your notes were kept.");
}

// ========================================
// 16. RESET ALL APPLICATION DATA
// ========================================

// Removes every key this application stores (and no other keys).
function resetAllData() {
  const confirmed = window.confirm(
    "This will delete all saved cafés and notes. Continue?"
  );

  if (!confirmed) {
    return;
  }

  Object.values(STORAGE_KEYS).forEach(key => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error("Could not remove saved data:", error);
    }
  });

  savedCafes = [];
  cafeNotes = {};

  cafes.forEach(cafe => {
    cafe.saved = false;
    cafe.liked = false;
    cafe.note = "";

    const noteForm = cafe.element.querySelector(".note-form");
    const textarea = cafe.element.querySelector("textarea");

    if (noteForm) {
      noteForm.classList.add("hidden");
    }
    if (textarea) {
      textarea.value = "";
    }

    updateCafeCard(cafe.element);
  });

  renderSavedCafes();
  showStatus("All saved data has been reset.");
}

// ========================================
// 17. EVENT LISTENERS
// ========================================

// Drink checkboxes.
drinkCheckboxes.forEach(checkbox => {
  checkbox.addEventListener("change", applyFilters);
});

// Price and popularity dropdowns.
priceFilter.addEventListener("change", applyFilters);
popularityFilter.addEventListener("change", applyFilters);

// Filter buttons.
clearFiltersButton.addEventListener("click", clearDrinkFilters);
resetFiltersButton.addEventListener("click", resetAllFilters);
emptyClearFiltersButton.addEventListener("click", resetAllFilters);

// Clear saved and reset all data.
clearSavedButton.addEventListener("click", clearSavedCafes);

if (resetAllDataButton) {
  resetAllDataButton.addEventListener("click", resetAllData);
}

// Handles Save, Like, Note and Delete Note buttons.
function handleCardClick(event) {
  const card = event.target.closest(".cafe-card");

  if (!card) {
    return;
  }

  const cafeId = card.dataset.id;

  if (event.target.closest(".save-button, .save-text-button")) {
    toggleSavedCafe(cafeId);
  } else if (event.target.closest(".like-button")) {
    toggleLike(cafeId);
  } else if (event.target.closest(".note-toggle-button")) {
    toggleNoteForm(card);
  } else if (event.target.closest(".delete-note-button")) {
    deleteNote(cafeId);
  }
}

// Handles note form submissions.
function handleNoteSubmit(event) {
  if (!event.target.matches(".note-form")) {
    return;
  }

  event.preventDefault();
  addNote(event.target);
}

// The same listeners cover the main collection AND the saved
// collection, including saved cards that are created later.
cafeGrid.addEventListener("click", handleCardClick);
savedGrid.addEventListener("click", handleCardClick);

cafeGrid.addEventListener("submit", handleNoteSubmit);
savedGrid.addEventListener("submit", handleNoteSubmit);

// ========================================
// 18. START THE APPLICATION
// ========================================

initializeApp();