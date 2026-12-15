# Testing Record – Café Collector

**Tester:** Maha Kahil
**Browser used:**
**Date tested:**
**Live site:** https://kahi0021.github.io/mtm6302-final-kahi0021/

## How to read this table

- **Starting condition:** how the app looks before the test.
- **Action:** what I do.
- **Expected result:** what should happen.
- **Actual result:** what really happened.
- **Outcome:** Pass or Fail.
- **Retest / published site:** the result after fixing a problem, and the result on the live site.

To reset the app between tests, click **Reset all data**.

## Tests

| # | Starting condition | Action | Expected result | Actual result | Outcome | Retest / published site |
|---|---|---|---|---|---|---|
| 1 | First visit, nothing saved | Open the page | 11 cafés show. Text says "Showing 11 of 11 cafés." Counter says "0 saved cafés." The empty collection message shows. No errors in the Console | | | |
| 2 | Nothing saved | Click **Save café** on Café One | Button changes to "Saved ♥". Café One appears in "My saved cafés". Counter says "1 saved café" and the empty message disappears | | | |
| 3 | Café One saved | Refresh the page | Café One is still saved, the button still says "Saved ♥", and the counter still says "1 saved café" | | | |
| 4 | Café One saved | Click **Saved ♥** on the card in "My saved cafés" | Café is removed from the collection. The button in the main list goes back to "Save café ♡". Counter says "0 saved cafés" and the empty message returns | | | |
| 5 | Nothing saved | Click Save then Unsave on Café Two five times in a row | Ends in the correct state, with no duplicate cards in the collection and the counter matches the cards | | | |
| 6 | Nothing liked | Click **Like** on Café Two, then click it again | First click shows "Liked ♥", second click shows "Like ♡" | | | |
| 7 | Café Two saved and liked | Click Like on the saved copy | The button changes on both the original card and the saved copy | | | |
| 8 | Café Two liked | Refresh the page | The like is gone, as described in the README limitations | | | |
| 9 | No notes | Click **Add note** on Café One, type "Great latte", click **Save note** | The note shows on the card, the form closes, and the message "Your note has been saved." appears | | | |
| 10 | No notes | Open the note form and click **Save note** with nothing typed | Message "Please write a note before saving." No note is saved | | | |
| 11 | No notes | Type only spaces and click **Save note** | Same message as test 10. No note is saved | | | |
| 12 | No notes | Paste more than 200 characters and click **Save note** | A message says the note cannot exceed 200 characters. No note is saved | | | |
| 13 | Note saved on Café One | Refresh the page | The note is still shown on Café One | | | |
| 14 | Note saved on Café One | Click **Edit note**, change the text, click **Save note** | The form shows the old text first, and the card shows the new note after saving | | | |
| 15 | Note saved, café saved and liked | Click **Delete note** | The note disappears and "Your note has been deleted." appears. The café stays saved and liked | | | |
| 16 | No filters selected | Check **Latte** | Only cafés that offer Latte show. The message shows the right count | | | |
| 17 | No filters selected | Check **Latte** and **Espresso** | Cafés that offer at least one of the two show | | | |
| 18 | No filters selected | Choose price **$** and popularity **4 and above** | Only cafés that are $ and rated 4 or 5 show | | | |
| 19 | No filters selected | Check **Espresso**, choose price **$** and popularity **4 and above** | "Showing 0 of 11 cafés." and the "No cafés found" message show | | | |
| 20 | No results showing | Click **Clear filters** in the empty message | All 11 cafés return and the empty message disappears | | | |
| 21 | Drink, price and popularity filters set | Click **Clear drink filters** | Drink boxes are unchecked. Price and popularity stay the same | | | |
| 22 | Drink, price and popularity filters set | Click **Reset all filters** | Everything returns to default and all 11 cafés show | | | |
| 23 | Café One saved | Choose a filter that hides Café One in the main list | Café One still shows in "My saved cafés" | | | |
| 24 | Two cafés saved, one with a note | Click **Clear saved cafés** | Collection is empty and the counter says "0 saved cafés". The message says notes were kept. The note is still there after saving that café again | | | |
| 25 | Cafés saved, liked and noted | Click **Reset all data** and choose **Cancel** | Nothing changes | | | |
| 26 | Cafés saved, liked and noted | Click **Reset all data** and choose **OK** | Saved cafés, likes and notes are all cleared. "All saved data has been reset." appears. In DevTools (Application → Local Storage) the two Café Collector keys are gone and no other keys are removed | | | |
| 27 | Bad data in storage | In DevTools, set `cafeCollectorSaved` to `not valid` and refresh | The page still loads with no saved cafés and no crash | | | |
| 28 | Any state | Use only the keyboard: Tab to buttons, press Enter or Space | Every button and form works and the focus outline is always visible | | | |
| 29 | Any state | Make the window narrow, about 375px wide | No sideways scrolling, text is readable and buttons are easy to use | | | |
| 30 | Live site | Repeat tests 1 to 3 on the published URL | Same results as on my computer, and all images and styles load | | | |

## Problems found and fixes

| Problem found | What I changed | Retest result |
|---|---|---|
| | | |