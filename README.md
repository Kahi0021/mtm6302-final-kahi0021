# Café Collector

Café Collector is a web application that helps Ottawa coffee lovers discover independent cafés. Users can filter cafés by coffee type, price and popularity, like cafés, save their favourites, and keep personal notes about their visits.

**Live site:** https://kahi0021.github.io/mtm6302-final-kahi0021/

## Project Information

- **Developer:** Maha Kahil
- **Client:** Cat Legault
- **Course:** MTM6302 – Final Project
- **Repository:** [mtm6302-final-kahi0021](https://github.com/Kahi0021/mtm6302-final-kahi0021)

### Assigned project vs. my own client idea

I built this application as the **developer**. It was assigned to me from Cat Legault's client brief, which is included in the `docs/` folder. It is a different project from the idea I submitted as a client in Milestone 1. My own client idea was built by another student and is not part of this repository.

## Features

- Browse 11 independent Ottawa cafés.
- Filter by coffee type (Latte, Cappuccino, Macchiato, Americano, Espresso). A café is shown if it offers at least one of the selected drinks.
- Filter by price range and popularity. All active filters work together.
- See how many cafés match the filters, with an empty-results message and a "Clear filters" button when none match.
- Like and unlike cafés.
- Save and unsave cafés. Saved cafés appear in "My saved cafés" with a live counter.
- Add, edit and delete a personal note (1 to 200 characters) for any café, with clear messages for invalid notes.
- **Clear saved cafés** empties the saved list and keeps the notes.
- **Reset all data** deletes everything the app has stored, after a confirmation.

## How to Use

1. Open the live site, or open `index.html` in a browser. No installation, build step or API key is needed.
2. Use the filters under "Discover cafés" to narrow the list. Use **Clear drink filters** to uncheck the drinks, or **Reset all filters** to clear everything.
3. Use **Like**, **Save café** and **Add note** on any café card.
4. Scroll to "My saved cafés" to see your collection. The same buttons work on the saved cards.
5. Use **Clear saved cafés** to empty your collection, or **Reset all data** to remove everything the app has saved.

## Local Storage

The app uses two project-specific keys:

| Key | What it stores |
|---|---|
| `cafeCollectorSaved` | An array of saved café IDs |
| `cafeCollectorNotes` | An object of personal notes, with the café ID as the key |

- Saved data is restored when the page loads, and the saved collection, buttons and notes are updated to match it.
- If stored data is missing or invalid, the app ignores it and starts empty.
- **Clear saved cafés** removes `cafeCollectorSaved` only. Notes are kept.
- **Reset all data** removes both keys and no other data in the browser.
- Likes are kept in memory for the current visit only. They are not saved after a refresh.

## Data Sources

- The café list is a fixed set of 11 cafés written directly in `index.html`, based on the client's brief. No external API is used.
- Saved cafés, likes and notes are created by the user.

## Project Structure

- `index.html` – page structure and café content
- `css/style.css` – styling and responsive layout
- `js/script.js` – final JavaScript for the application
- `assets/images/` – hero banner and café images
- `docs/` – brief, plan, wireframes, communication log, pseudocode, testing record and client feedback

## Documentation

- [Original Client Brief](docs/mtm6302-milestone-1-LEGA0296.pdf)
- [Application Plan and Architecture](docs/application-plan.pdf)
- [Wireframes](docs/wireframes.pdf)
- [Communication Log](docs/communication-log.md)
- [Progress Report](docs/progress.md)
- [Testing Record](docs/testing-record.md)

## Technical Summary

All of the application's behaviour is in `js/script.js`.

| Requirement | Where it is used |
|---|---|
| Variables | `const` for `STORAGE_KEYS`, `MAX_NOTE_LENGTH` and the selected DOM elements. `let` for `savedCafes`, `cafeNotes`, `selectedDrinks`, `selectedPrice` and `selectedPopularity`, which change as the user interacts |
| Objects | `cafes` is an array of objects with `id`, `name`, `description`, `drinks`, `price`, `popularity`, `saved`, `liked` and `note`, built in `buildCafeObjects()`. `cafeNotes` and `STORAGE_KEYS` are also objects |
| Functions | Named functions such as `applyFilters`, `toggleSavedCafe`, `toggleLike`, `addNote`, `deleteNote`, `renderSavedCafes`, `updateCafeCard`, `clearSavedCafes` and `resetAllData`. Shared helpers such as `getCafe` and `updateAllMatchingCards` are reused by several features |
| Logic | Filter matching in `applyFilters`, note validation in `addNote` (empty note and more than 200 characters), save and like toggles, and empty-state checks |
| Updating the DOM | `updateCafeCard` (button text, `aria-pressed`, note display), `applyFilters` (showing and hiding cards, results message), `renderSavedCafes` (saved cards, counter, empty message) and `showStatus` (status messages) |
| DOM events | `addEventListener` for `change` on the filters and `click` on the buttons, plus `click` and `submit` listeners on both café grids (`handleCardClick`, `handleNoteSubmit`). No inline event attributes are used |
| Local Storage | `loadFromStorage`, `saveToStorage`, `saveApplicationData`, `restoreApplicationData`, `clearSavedCafes` and `resetAllData`. They check for saved data before parsing and use `JSON.stringify()`, `JSON.parse()` and `try/catch` |

## Accessibility and Responsiveness

- Every input has a visible label, and all actions use real `<button>` elements.
- Save and Like buttons use `aria-pressed` to show their state.
- Result counts, note messages and status messages use `aria-live` so changes are announced.
- Café images have descriptive alternative text, and popularity ratings have a text label for screen readers.
- The layout adapts to narrow and wide screens.

## Credits

- Café photos and the hero banner were chosen for this course project and are used for educational purposes only.
- All HTML, CSS and JavaScript was written for this project. No JavaScript libraries or frameworks were used.
- Project brief and requirements: Cat Legault (client) and the MTM6302 course.

## Known Limitations

- Likes are not saved after a refresh.
- The café list is fixed, and users cannot add new cafés.
- The café names are example names, such as "Café One".
- Saved cafés appear in the same order as the main list, not in the order they were saved.
- Data is stored in one browser on one device, so it does not sync between devices.
- Clearing the browser's site data also removes saved cafés and notes.

## Reflection

I worked on this project in two roles. As the client, I wrote a brief describing the app I wanted another student to build and had to make my requirements clear enough that someone else could plan them. As the developer, I contacted my client, Cat Legault, to confirm my understanding of the brief and kept a communication log in the `docs/` folder so my decisions were recorded.

One challenge was keeping the HTML, CSS and JavaScript consistent, because I built them in stages. After writing the pseudocode plan in Milestone 3, I had to make sure the final JavaScript followed it. That meant matching the structure of the note forms, the button classes and the element IDs to the code. A decision I made was to follow the plan and keep likes in memory only, and I documented that as a limitation instead of changing the scope.

I learned how to keep the page and the data in sync by storing each café's state in objects and updating the cards from one function. I also learned how event delegation lets the buttons in the saved collection work even though those cards are created later, and how to restore saved data safely from Local Storage. Finally, I learned that testing and clear documentation are as important as writing the code.