
/*
========================================
CAFE COLLECTOR
JavaScript Development Plan
Milestone 3 - Pseudocode
========================================

Project:
A website that helps users discover independent
cafes in Ottawa and save their favourite places.

JavaScript functionality is planned below.
The interactions are not implemented yet.
*/


// ========================================
// 1. APPLICATION DATA AND VARIABLES
// ========================================

// Create an array of cafe objects.
// Each cafe object will contain:
// - A unique ID
// - Cafe name
// - Description
// - Available drinks
// - Price category
// - Popularity value
// - Saved status
// - Like status
// - Personal note

// Create an array to store all cafe information.

// Create an array to store the IDs of saved cafes.

// Create an object to store personal notes for each cafe.

// Create an array to store the currently selected drink filters.

// Create variables to store the selected price and popularity filters.

// Use Local Storage to preserve saved cafes and notes
// when the user refreshes or closes the browser.


// ========================================
// 2. SELECTING DOM ELEMENTS
// ========================================

// Select all cafe cards from the page.

// Select all drink filter checkboxes.

// Select the price filter dropdown.

// Select the popularity filter dropdown.

// Select the buttons used to clear and reset filters.

// Select the saved cafes section and saved cafes grid.

// Select the saved cafes counter.

// Select the Clear Saved button.

// Select all Like buttons.

// Select all Save buttons.

// Select all note forms and text areas.

// Select the empty results message.

// Select the empty saved collection message.

// Select the filter feedback message.


// ========================================
// 3. APPLICATION STARTUP
// ========================================

// When the page loads:

// 1. Check Local Storage for previously saved cafes.

// 2. If saved cafes exist, retrieve and parse the stored data.

// 3. Restore the saved cafe IDs into the saved cafes array.

// 4. Check Local Storage for previously written notes.

// 5. If notes exist, retrieve and restore them.

// 6. Update the saved cafe buttons to show their current status.

// 7. Display the saved cafes in the collection section.

// 8. Update the saved cafes counter.

// 9. Display the empty collection message if no cafes are saved.

// 10. Display the initial cafe collection.


// ========================================
// 4. DRINK FILTER FUNCTIONALITY
// ========================================

// When a user selects or deselects a drink checkbox:

// 1. Read all currently selected drink checkboxes.

// 2. Store their values in the selected drinks array.

// 3. Loop through all cafe objects.

// 4. Check which drinks each cafe offers.

// 5. If no drinks are selected, display all cafes.

// 6. If drinks are selected, display a cafe when it offers
//    at least ONE of the selected drinks.

// 7. Hide cafes that do not match the selected drinks.

// 8. Update the number of visible cafes.

// 9. Display a message if no cafes match the filters.

// 10. Update the filter feedback message.


// ========================================
// 5. PRICE FILTER FUNCTIONALITY
// ========================================

// When the user changes the price dropdown:

// 1. Read the selected price category.

// 2. Compare it with each cafe's price category.

// 3. Display cafes matching the selected price.

// 4. If "All prices" is selected, do not filter by price.

// 5. Combine the price filter with the selected drink filters.

// 6. Update the visible cafe cards.

// 7. Display the empty results message if no cafes match.


// ========================================
// 6. POPULARITY FILTER FUNCTIONALITY
// ========================================

// When the user changes the popularity dropdown:

// 1. Read the selected popularity value.

// 2. Compare the selected value with each cafe's popularity.

// 3. Display cafes that meet or exceed the selected popularity.

// 4. If "All ratings" is selected, do not filter by popularity.

// 5. Combine the popularity filter with the other active filters.

// 6. Update the visible cafe cards.

// 7. Display the empty results message if no cafes match.


// ========================================
// 7. CLEARING AND RESETTING FILTERS
// ========================================

// When the user clicks "Clear drink filters":

// 1. Uncheck all drink filter checkboxes.

// 2. Clear the selected drinks array.

// 3. Keep the price and popularity filters unchanged.

// 4. Refresh the displayed cafe cards.

// 5. Update the filter feedback message.


// When the user clicks "Reset all filters":

// 1. Uncheck all drink filter checkboxes.

// 2. Reset the price dropdown to "All prices".

// 3. Reset the popularity dropdown to "All ratings".

// 4. Clear all selected filter variables.

// 5. Display all cafe cards again.

// 6. Update the filter feedback message.

// 7. Hide the empty results message.


// ========================================
// 8. SAVE AND UNSAVE CAFES
// ========================================

// When the user clicks a Save button:

// 1. Identify the cafe using its unique ID.

// 2. Check whether the cafe is already saved.

// 3. If it is not saved, add its ID to the saved cafes array.

// 4. If it is already saved, remove its ID from the array.

// 5. Update the appearance and accessibility state
//    of both Save buttons belonging to that cafe.

// 6. Update the saved cafes collection.

// 7. Update the saved cafes counter.

// 8. Show the empty collection message when appropriate.

// 9. Save the updated saved cafes array to Local Storage.


// ========================================
// 9. LIKE FUNCTIONALITY
// ========================================

// When the user clicks the Like button:

// 1. Identify the selected cafe.

// 2. Check its current like status.

// 3. If it is not liked, change its status to liked.

// 4. If it is already liked, change its status to unliked.

// 5. Update the button text and appearance.

// 6. Update the button's aria-pressed attribute.

// 7. Keep the like status associated with the correct cafe.


// ========================================
// 10. ADDING A PERSONAL NOTE
// ========================================

// When the user opens the note form:

// 1. Identify the cafe associated with the form.

// 2. Display the note form.

// When the user submits the note form:

// 1. Prevent the form from reloading the page.

// 2. Read the text entered in the textarea.

// 3. Remove unnecessary spaces from the beginning and end.

// 4. Check that the note is not empty.

// 5. Check that the note does not exceed 200 characters.

// 6. If validation fails, display an error message.

// 7. If validation succeeds, associate the note with the cafe ID.

// 8. Save the note in the notes object.

// 9. Display the saved note in the cafe card.

// 10. Hide the note form after successful submission.

// 11. Save the updated notes object to Local Storage.


// ========================================
// 11. DELETING A PERSONAL NOTE
// ========================================

// When the user clicks Delete Note:

// 1. Identify the cafe associated with the note.

// 2. Remove that cafe's note from the notes object.

// 3. Remove the displayed note from the cafe card.

// 4. Hide the saved note area.

// 5. Save the updated notes object to Local Storage.

// 6. Keep the cafe's saved and liked status unchanged.


// ========================================
// 12. DISPLAYING THE SAVED COLLECTION
// ========================================

// Create a function to display saved cafes.

// 1. Clear the existing content inside the saved cafes grid.

// 2. Loop through the saved cafe IDs.

// 3. Find the matching cafe information.

// 4. Create a saved cafe card using the cafe information.

// 5. Display its name, description, drinks, price and popularity.

// 6. Include its Save, Like and Note controls.

// 7. Display all saved cafe cards in the collection section.

// 8. Update the saved cafe counter.

// 9. If the collection is empty, display the empty collection message.

// 10. If the collection contains cafes, hide the empty message.


// ========================================
// 13. CLEARING SAVED CAFES
// ========================================

// When the user clicks "Clear Saved":

// 1. Remove all cafe IDs from the saved cafes array.

// 2. Clear the saved cafes data from Local Storage.

// 3. Keep personal notes and like statuses unchanged.

// 4. Update all Save buttons to show their unsaved state.

// 5. Clear the saved cafes grid.

// 6. Update the saved cafes counter to zero.

// 7. Display the empty collection message.


// ========================================
// 14. EVENT LISTENERS
// ========================================

// Add change event listeners to all drink checkboxes.

// Add a change event listener to the price dropdown.

// Add a change event listener to the popularity dropdown.

// Add a click event listener to the Clear Drink Filters button.

// Add a click event listener to the Reset All Filters button.

// Add click event listeners to all Save buttons.

// Add click event listeners to all Like buttons.

// Add submit event listeners to all note forms.

// Add click event listeners to all Delete Note buttons.

// Add a click event listener to the Clear Saved button.

// Make sure event listeners work for all cafe cards,
// including cards displayed in the saved collection.


// ========================================
// 15. LOCAL STORAGE MANAGEMENT
// ========================================

// Create a function to save application data.

// 1. Convert the saved cafe IDs into a JSON string.

// 2. Store the saved cafe IDs in Local Storage.

// 3. Convert the notes object into a JSON string.

// 4. Store the notes object in Local Storage.

// 5. Handle possible storage errors.

// Create a function to restore application data.

// 1. Retrieve the saved cafe data from Local Storage.

// 2. Parse the stored JSON data.

// 3. Retrieve and parse personal notes.

// 4. If stored data is missing or invalid,
//    initialize empty arrays and objects.

// 5. Restore the current application state.


// ========================================
// 16. EMPTY STATES AND FEEDBACK
// ========================================

// If no cafes match the selected filters:

// 1. Display the empty results message.

// 2. Explain that no cafes match the current selections.

// 3. Allow the user to clear the filters.

// If no cafes are saved:

// 1. Display the empty saved collection message.

// 2. Encourage the user to explore and save cafes.

// If a note is successfully saved:

// 1. Display the saved note.

// 2. Show confirmation feedback.

// If note validation fails:

// 1. Display an appropriate error message.


// ========================================
// 17. API AND ERROR HANDLING
// ========================================

// This project does not require an external API.

// Cafe information will be stored locally in the application.

// No API loading state is required.

// Handle Local Storage errors and invalid stored data
// so the application can still display its cafe collection.


// ========================================
// END OF JAVASCRIPT DEVELOPMENT PLAN
// ========================================

// All interactions above are planned for the final project.
// They are not implemented in this Milestone 3 pseudocode file.



