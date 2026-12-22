# Tenet

A local macOS notebook for turning experiences into principles. Launch Tenet.app on the Mac that built it. Writing, editing and category navigation work offline. Optional GPT-6 Luna grouping uses your own OpenAI API key.

## Interactive guide

Tenet opens the guide when it creates a library on first launch. Press Return to start, use the arrows to choose a topic, or press Esc to skip. Existing libraries open on Home. Reopen the guide anytime with ⇧⌘T, from Home or Settings, or from Help → Interactive Guide.

Practice writing, reviewing daily lessons, adopting a reflection, moving lessons on the map, starring and undoing, searching, and writing in the diary. Each exercise responds as you work. Use ⌘← and ⌘→ to move between topics, F6 to switch between practice and the guide controls, and ⌘. to leave. You can move on at any time.

The guide uses a temporary sample library. Returning to the topic menu, finishing or leaving the guide discards practice changes. Practice never writes to your library or sends lessons to Luna.

## Start on Home

Press ⌘0 to return. Choose a destination with the arrow keys and Return, or press its shortcut. On Home, press the key shown on each button.

| Destination | Home | Global shortcut |
| --- | --- | --- |
| Daily lessons | 1 | ⌘1 |
| Explore new lessons | 2 | ⌘2 |
| Mind map | M | ⌘M |
| Resume lessons | ⌘L | ⌘L |
| Starred | 5 | ⌘5 |
| New lesson | L | ⌘↵ in Lessons |
| New Diary Entry | J | ⌘↵ in Diary |
| Resume today’s diary | ⌘J | ⌘J |
| Search lessons | ⇧L | ⇧⌘L |
| Search diary entries | ⇧J | ⇧⌘J |
| Search current view | F or / | ⌘F |
| Commands | K | ⌘K |
| Settings | , | ⌘, |
| Shortcuts | ? | ⌘/ |
| Interactive guide | T | ⇧⌘T |

Returning Home uses a short crossfade. Turn on Reduce Motion in macOS to skip the animation. F or / opens lesson search in one sidebar beside the page. Use ↑ and ↓ to preview, then click a lesson or press Return to open it on its own. Esc or the close button hides the sidebar.

On Home use L for a new lesson or J for a new diary entry. Open Mind map from the bottom of Search lessons or press M. Escape returns to the previous search after closing any map details and clearing the map filter. Shift-L searches all lessons and Shift-J searches diary entries from any main view. Add Command while typing. The search buttons on Home sit below the matching New actions. Use ⌃⌘M to minimize the window. K finds a lesson, category or command from Home. Escape backs out one level at a time. While personalizing a reflection, save or cancel your edits before switching views.

## Writing in Lessons and Diary

Use the switch at the top of the writing page to move between Lessons (⌘L) and Diary (⌘J). Returning directly from Diary to Lessons selects the lesson you left if it still exists. Both notebooks open with one page. Search (⌘F) reveals the list in the current notebook. The lesson sidebar has tabs for All lessons, Starred and Trash. The green button starts a new lesson or diary entry. Use Tab to reach the toolbar and the arrow keys to move between its controls.

Both pages save as you type. The calendar above the title changes the date, and the trash icon moves the item to its own Trash. Lessons keep their categories, principle and headings. The diary has a free-form writing area and a week picker below the page.

### Filter lessons by category

In All lessons, type @ in the empty search field or choose the folder button. Type part of a category name, use ↑ or ↓ and press Return. Continue typing to search within that category. ⌘G changes the filter while keeping your search text. Press Esc to cancel the picker. Clear the category using the × beside its name or Backspace in the empty lesson search field.

The picker shows a lesson count for each category, including No category. Use the menu beside a category to edit it, or choose New category below the list.

## Diary

Press J or choose New Diary Entry on Home for a blank entry dated today. Press ⌘J to resume today’s latest entry. Type freely, with no title or category. Text saves automatically. A completely empty entry disappears from the library.

- Press ⌘Return to start another entry on the displayed day. The times below the page switch between that day’s entries.
- Dots on the week mark days you’ve written. Select a day, use the arrows beside the week or press ⇧⌘D to jump to a date. To move an existing entry, use its calendar button or search for “Change entry date” with ⌘K.
- Use ⌘[ and ⌘] for the previous and next entry. Press ⌘F to search by text or date. Use ↑ and ↓ to choose a result and Return to open it. F6 moves between the list and the writing page.
- Esc clears a search, closes the entry list, then returns Home. ⌘0 goes straight Home.
- ⌘Delete moves the current entry to diary Trash. Choose Search → Trash to restore an entry or delete it permanently. ⌘Z and ⇧⌘Z undo and redo changes during the session.

Diary entries are separate from lessons, the mind map, Daily lessons and AI grouping. They are stored in the same unencrypted local library and included in snapshots and JSON backups, including diary Trash. A full restore replaces the diary too. Older backups without a diary open with an empty diary.

## Write a lesson

- Press L on Home or ⌘Return in Lessons to start a new page. New lessons always open on a single page. The cursor starts in the title. Pages open without an illustration. Settings → Page style also offers a Contours header. One line is enough. Text saves automatically. An empty page leaves no blank lesson.
- Return moves from title to principle. Shift-Return adds a line in the title. Tab and Shift-Tab move between fields. The principle, notes and headings are optional.
- Escape finishes the page and returns Home, or to the map if you started there. ⌘Return starts another page with the same category. Tenet reopens an unfinished Quick Add draft from version 1.0 the first time you start a new page.
- Start inside a category to use it. Press ⇧⌘M to pick a category. With Luna connected, Tenet files unassigned new lessons when you finish.
- Choose Settings → Manage starter lessons to clear the six unedited examples.

## Notes and headings

Write directly in the notes area. To start a section, use ⇧⌘H or Add heading, type your heading and press Return. You can also type `## My heading` on a separate line in your notes and press Return.

Edit headings in place. With the cursor in a heading, press ⌥↑ or ⌥↓ to move that section with its text. Each section’s ellipsis menu also offers reordering, adding a heading to plain text, removing just the heading, or deleting a section after confirmation.

Older libraries and backups are upgraded when opened. Existing nonempty fields become editable sections with their original headings. Version 3 backups require Tenet 1.6 or later. Upgrading older backups drops tag metadata and legacy suggestions. Text stays intact.

## Undo and redo

Press ⌘Z to undo and ⇧⌘Z to redo. The Edit menu and ⌘K offer both actions. Tenet groups continuous typing into short runs and remembers up to 150 edits for the current session. Moving several lessons at once is one edit. You can step back through writing, headings, dates, stars, category changes, moves, adoptions, deletions and restores, even after switching views. A new edit clears the redo history.

Search fields and unfinished personalization have separate text history. Undoing a saved adoption removes the copy from your library. Restoring a backup or quitting Tenet clears the in-memory history. Your latest changes are saved locally.

## Keyboard navigation

- ⌘Delete (⌘⌫) moves the current lesson to Trash. Press ⌘Z to undo, or open Trash and choose Restore. This shortcut never empties Trash.

- ⌘[ goes to the previous lesson and ⌘] goes to the next. Both work inside the editor, search and the map side panel. They follow the current list order and stop at either end.

- Outside text fields, F searches the current view, K opens Commands, L starts a new lesson, J starts a new diary entry, 0 goes Home and ? shows shortcuts. With a lesson row or map item focused, ⇧M moves it, A selects all and Space toggles individual items. Z undoes and Shift-Z redoes edits. The Command shortcuts remain available while typing.
- ⌘K opens Commands. Type a lesson, category, or action, then select with the arrow keys and Return. ⌘/ shows the keyboard guide.
- Tab and Shift-Tab visit controls in either direction, including menus, dialogs, swatches and map nodes. F6 and Shift-F6 change panes. Depending on your Mac keyboard, hold Fn to send F6.
- Use ↑ and ↓ to preview results. From the list, ← returns to the search field, → or Return opens the lesson on its own, and Escape closes search.
- In the mind map, press ↑ or ↓ to expand one category at a time. The three columns start at the top. Long lists scroll independently so switching branches keeps the map at the same size. Press → to enter the lessons, ← to return to the branch and Return to open a lesson in the side panel. The map shows titles only. Edits save automatically. Escape returns to the selected node, preserving the zoom, filter and scroll position. Use ⌘F to filter the map.
- Press Space to toggle checkboxes, Return to activate buttons, ⌘Return to submit a dialog and Escape to dismiss it. In the date dialog you can type a date as YYYY-MM-DD. Press U while an Undo notification is visible outside of a text field to reverse the action.
- Native macOS file dialogs use standard system shortcuts. Use ⌘⇧G to enter a path, Return to confirm and Escape to cancel.

## Reading

- Press 1 for Daily lessons or 2 for Explore from either reading page or Home. While writing, use ⌘1 and ⌘2.
- Daily lessons opens your reminders. Up to three lessons from your own library appear one at a time, read-only. Untouched examples, Trash and unanswered questions are skipped.
- ⌘2 opens Explore new lessons. Each visit draws up to three short reflections from 250 original interpretations of 25 authors’ work. The byline links to a speech, book or reference page. The prompts are paraphrases and practical applications. The collection is built in and works offline. Opening a source link uses your browser.
- Press R in either reading view to refresh the selection. Daily lessons remembers the latest set for the rest of the local calendar day. Finish or cancel personal edits before refreshing.
- From Explore, press B to search all 250 reflections or P to browse the 25 people. Each person has ten reflections. Type in the search box, use ↑ or ↓ and press Return. ← and → move between reflections in the results. Escape returns to the list at your previous position. Press R for three random ideas again, or ⌘R while typing in the catalog search box.
- ← and → move through a selection. Return moves forward. Escape exits. Press N to show or hide notes. Each Explore reflection includes an explanatory paragraph.
- In Explore, A adopts a copy with its notes and source link. E lets you personalize the title, principle and notes first. Press ⌘Return to save your version or Escape to cancel the edits. You can edit adopted lessons in All lessons.
- Adopted lessons follow the same automatic filing rules as other new lessons. Browsing and passing use no API credits. Reading history and daily selections are saved with the library. Random picks skip adopted lessons and cycle through unseen ideas before repeating them. The full collection includes all reflections and marks those you have already adopted.

## Move lessons

For one lesson, press ⇧⌘M or click its category. Type part of a destination name, then press Return. You can also create a category in the picker.

For several lessons, open a category with ⌘G. Click Select or press Space on a list row. Use ↑ and ↓ to browse, Space to toggle individual rows and Shift with ↑ or ↓ to select a range. With a mouse, use ⌘click and Shift-click. Press ⇧⌘M to search the destinations, or click one in the right pane. Escape cancels the selection.

For a whole category, open it and press ⌘A in the list, then ⇧⌘M. A search limits Select All to the matching rows. In a text field, ⌘A selects the text instead. Press ↓ from the search field to focus the results. Trash is excluded.

In the mind map, drag a lesson by its title or grip onto another category. The destination lights up before you release. During a drag, empty categories and categories hidden by the filter appear at the end of the category column. Hold near the edge to scroll. Press Escape or release on empty space to cancel.

Choose Select lessons or use Space or ⌘click for individual lessons. Use Shift-click or Shift with ↑ and ↓ for a range. ⌘A selects the matching lessons in the current branch. Drag any selected lesson to move the group. You can also use ⇧⌘M and type the destination. You stay in the map.

Use ⌘Z to return moved lessons to their original categories. A move keeps the writing, dates and stars intact.

## Categories

- ⌘G opens a searchable category list. ⌥⌘1 through ⌥⌘9 jump to the first nine categories in picker order. ⌥⌘↑ and ⌥⌘↓ move to the previous or next category. On the map these shortcuts keep you on the map.
- ⇧⌘N creates a category. Tab to a category’s edit button to rename or delete it. Removing a category keeps its lessons.
- Press Escape to finish a new page, ⌘Return to write another or switch to another lesson. When connected, Luna files completed entries without a category in the background. Explicit category choices take priority. Without a key, or when Luna cannot decide, the lesson stays in All lessons with no category. ⇧⌘M changes it anytime.
- ⌘F searches the current view. ⌘L opens Lessons, ⌘M opens Mind map and ⌘5 opens Starred. ⌘D toggles the star.

## Smart grouping

You control the category list. Without an API key, categories are assigned manually. Choose Settings → Smart grouping → Add OpenAI API key to enable GPT-6 Luna. Keychain stores the key on this Mac, outside library files and backups. Removing the key turns off smart grouping.

When enabled, finishing a new lesson without a category sends your category names and the first 500 characters of the title, 900 of the principle and 1,800 of the notes, including headings, to OpenAI. An interrupted automatic request may resume on the next launch. Explicitly assigned new entries skip this automatic call. Tenet uses the Responses API with store set to false. OpenAI’s API data policies still apply. See https://developers.openai.com/api/docs/guides/your-data.

Opening the map makes no network requests. Press ⇧⌘G to ask Luna for lesson moves for existing entries with missing or outdated results. This includes manually categorized entries, excludes Trash and requires confirmation. Select individual proposals in Review, then press ⌘Return to save. You can undo the moves with ⌘Z.

Open Category ideas from the map, ⌘G or ⌘K to request up to three new category names or renames. This separate request sends category names and the titles and category assignments of up to 200 recent titled lessons. It excludes starter entries, Trash, notes and principles. Open a proposal, adjust the name, color and icon, then save it in the category editor. Nothing changes until you confirm.

Settings → Smart grouping → Compare on 150 mock lessons sends fictional data with reference answers kept on this Mac. The main score covers 120 examples. Separate tests cover 12 abstentions and 18 custom-category examples. Local scores are frozen from the earlier benchmark. The comparison remains available until you quit.

API runs are charged to your OpenAI project. The session cost shown under Smart grouping uses reported input and output tokens and standard short-context rates of $0.10 and $0.50 per million respectively. It excludes requests without usage data, discounts, taxes and surcharges. Check https://developers.openai.com/api/docs/pricing for current rates.

## Storage

Tenet writes to ~/Library/Application Support/Tenet/Library.json. The library is plain JSON with user-only permissions. Files are unencrypted. Tenet makes a snapshot before the first save of a session and before restoring a backup, keeping up to ten snapshots. A snapshot can retain items removed from Trash.

Settings → Export JSON backup saves the full library, including diary entries, Trash and any unfinished Quick Add draft. Keep a copy on a separate disk. Restore from backup replaces the library after confirmation. The data folder is accessible through Settings. Cached category suggestions are part of the backup.

## Share Tenet with another Mac user

Send only `outputs/Tenet-Mac.zip`. The archive contains a Universal app for Apple silicon and Intel Macs and a short installation guide. This locally signed build has no Developer ID signature or Apple notarization. See [Apple’s first-open guidance](https://support.apple.com/en-us/102445).

The shared build uses bundle identifier `local.tenet.shared`, separate preferences and a separate Keychain service. Its library and snapshots live under `~/Library/Application Support/Tenet Shared/`. A new library starts with six editable fictional examples and the interactive guide. Future updates reuse that library. The personal build continues to use `~/Library/Application Support/Tenet/`.

## Build from source

On a Mac with a recent Command Line Tools installation, run `./build.sh` from this folder. This produces a locally signed Tenet.app for the current machine. The included icon is already built. The project uses Objective-C, AppKit, WebKit and the Security framework. The editor uses HTML, CSS and JavaScript. No package installation is required.

For updates, run the same script in the same folder. It checks the new signature and saves the previous app in a versioned ZIP under `.archives.noindex`. It verifies the backup before replacing the app at its original path. If Tenet is running, the updater asks it to quit normally and reopens it afterward. The library stays in Application Support.

In the development workspace, run `work/Tenet/build.sh` without arguments. This updates `outputs/Tenet.app`, `outputs/Tenet-Mac.zip` and `outputs/Tenet-Source.zip` together and stores previous releases in one archive per version under `work/.archives.noindex`.
