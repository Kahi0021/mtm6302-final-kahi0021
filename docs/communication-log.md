
# Communication Log: Café Collector

This document records communication with the client, the clarifications received, and the decisions made during the planning of Café Collector. Private messages and personal contact details are not reproduced.

## First Contact

**Date:** November 23, 2026  
**Time sent:** 5:21 PM (verify against your email)  
**Client response:** 6:06 PM  
**Method:** Email

### Question 1: Coffee type selection
- **Question:** When users select multiple coffee types, should cafés match any or all selected types?
- **Client response:** The client preferred cafés that specialize in the selected coffee types.
- **Decision:** Use ANY-match filtering (A1).
- **Reason:** A café can appear if it specializes in at least one selected drink.

### Question 2: Café data
- **Question:** Who will provide the café data, and how many cafés are needed?
- **Client response:** The client provided five coffee types and requested approximately 10–12 local cafés.
- **Decision:** Use a fixed list of 11 cafés and five coffee types (A4).
- **Reason:** The application does not require an external API.

### Question 3: Price and popularity
- **Question:** Should price and popularity filters be included?
- **Client response:** The client confirmed that both filters should be included.
- **Decision:** Add price and popularity filters (F5).
- **Reason:** These filters help users compare cafés.

### Question 4: Like, Save, and notes
- **Question:** Should Like and Favourite be separate? Should notes be editable or deletable?
- **Client response:** The client requested that Favourite be renamed Save and that notes could be edited and deleted.
- **Decision:** Keep Like and Save as separate features. Allow users to add and remove notes. The Edit option was later excluded following instructor feedback.
- **Reason:** Like and Save have different purposes, and the interface follows the instructor's direction.

### Question 5: Clear Saved
- **Question:** Should there be a Clear Saved button?
- **Client response:** The client confirmed that this would be useful.
- **Decision:** Include a Clear Saved button (A3). It removes saved cafés only.
- **Reason:** Likes and notes should remain unchanged.

### Question 6: Error messages
- **Question:** Should the application include error messages?
- **Client response:** The client agreed that error handling would be a good idea.
- **Decision:** Include relevant validation and error messages (A6).
- **Reason:** Users should receive feedback when an action cannot be completed.


## Second Contact

**Date:** November 24, 2026  
**Time sent:** 6:20 PM  
**Client response:** 6:23 PM  
**Method:** Email

**Purpose:** Follow up to confirm the coffee-type selection, price and popularity filters, and saved-café behaviour.

### Question 1: Multiple coffee types
- **Question:** How should multiple selected coffee types work?
- **Client response:** The client confirmed that cafés specializing in either selected drink are acceptable, if time permits.
- **Decision:** Keep ANY-match filtering as an optional implementation priority.
- **Reason:** This follows the client's preference while allowing the feature to be prioritized according to available time.

### Question 2: Price and popularity filters
- **Question:** Are the price and popularity filters acceptable?
- **Client response:** The client confirmed that they work for her.
- **Decision:** Include price levels ($, $$, $$$) and popularity ratings from 1 to 5.
- **Reason:** These filters were approved by the client.

### Question 3: Clear Saved behaviour
- **Question:** What should Clear Saved remove?
- **Client response:** The client clarified that only saved cafés should be removed.
- **Decision:** Clear Saved removes saved cafés but keeps Likes and notes.
- **Reason:** Other user data should not be affected.


## Additional Development Decision

## Additional Development Decisions
 
### Edit option removed
Following instructor feedback, the Edit option was removed from the planned interface. Users can add and delete notes, but cannot edit an existing note. In the final application, the Add note button is hidden while a note exists. To change a note, the user deletes it and adds a new one.
 
### Likes are not saved after a refresh
The Milestone 3 JavaScript plan stores saved cafés and notes in Local Storage, but not likes. The final application follows the plan, so likes last for the current visit only. This is listed as a known limitation in the README.
 
### Reset all data button added
The course requires a way to clear all of the application's saved data. A Reset all data button was added. It removes only the two storage keys used by the application, after a confirmation. Clear Saved still works as the client requested and removes saved cafés only.
 
 
## Client Testing of the Final Application
 
### Third Contact: Request for feedback
**Date:14/12/2026**  
**Method:** Email
 
**Purpose:** I sent the client the published link and asked her to try filtering, liking, saving, adding and deleting notes, refreshing the page, and the Clear saved and Reset all data buttons. I asked whether the app does what her brief asked for, whether anything was confusing, broken or missing, and whether she wanted anything corrected.
 
**Client response date:14/12/2026**
 
**Client response:** The client said the application does what her brief asked for and did not request any corrections. She also said one item seemed to be broken, but her message did not say what it was.
 
### Issue reported: saved café counter
The item the client pointed out was the saved café counter in the "My saved cafés" section. The text "0 saved cafés" was overflowing its small circular badge.
 
- **Cause:** The existing CSS styled the counter as a small circle meant for a single number. The JavaScript now writes the full text, for example "1 saved café", which did not fit.
- **Decision:** Update the CSS for `#saved-count` so the badge fits its text.
- **Date fixed:**
- **Retest:** The counter was checked with 0, 1 and 2 saved cafés on a wide screen and a narrow screen. The result is recorded in the testing record.
 
### Note about the version the client tested
The version the client tested still allowed editing a note. After her testing, the Edit option was removed from the application to follow the instructor's direction (see "Edit option removed" above). The client did not ask for any other changes.
 

## Summary of Decisions

- Use five coffee types: Latte, Cappuccino, Macchiato, Americano, and Espresso.
- Include the 11 cafés provided by the client.
- Use ANY-match filtering for multiple selected coffee types if time permits.
- Include price and popularity filters.
- Keep Like and Save as separate actions.
- Allow users to add and remove notes.
- Do not include an Edit option for notes.
- Include a Saved view and Clear Saved button.
- Clear Saved removes saved cafés only; Likes and notes remain unchanged.
- Include appropriate empty-state and validation messages.


