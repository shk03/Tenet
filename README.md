# Tenet

**A place to write down what happened and decide what to do next time.**

Tenet is a keyboard-first diary and lesson book for macOS. Write a few lines while an experience is fresh. When you notice a lesson worth keeping, give it a page of its own. Tenet brings those pages back in small daily selections.

[Download for Mac](https://github.com/shk03/Tenet/releases/latest/download/Tenet-Mac.zip) · [Keyboard shortcuts](#keyboard-essentials) · [Full user guide](work/Tenet/README.md)

## A 36-second keyboard tour

Follow one idea from a diary entry to a daily reminder. Each shortcut appears on screen as you go.

https://github.com/user-attachments/assets/7343e6b4-e766-4617-88e9-10d5a342758e

[Download the video (MP4, 2.1 MB)](https://github.com/shk03/Tenet/releases/latest/download/Tenet-Keyboard-Tour.mp4)

<details>
<summary>View the Home screen</summary>

![Tenet Home with Daily lessons, Explore new lessons, and keyboard shortcuts for writing and searching both notebooks](docs/home.png)

</details>

## From a diary entry to a daily reminder

Try the example from the video. Everything saves as you type.

1. **Write what happened.** Press <kbd>J</kbd> on Home. Write “A walk turned my angry email into two calm lines.” Press <kbd>Esc</kbd> to go home.
2. **Capture the lesson.** Press <kbd>L</kbd> and type “Walk before you reply.” That title is enough. To add a principle, press <kbd>Return</kbd> and write “Give a difficult email ten minutes to cool.”
3. **File it if you want to.** Press <kbd>⇧</kbd> <kbd>⌘</kbd> <kbd>M</kbd>, type “work” and press <kbd>Return</kbd>. You can also skip this step. Every lesson is searchable.
4. **Revisit it.** Press <kbd>Esc</kbd> to go home, then <kbd>1</kbd> for Daily lessons. Your new principle is eligible for the next selection.

Diary entries stay in the diary. You decide which experiences become lessons.

## Find a thought or borrow a new one

| View | What you can do |
| --- | --- |
| **Daily lessons** | Read up to three of your own lessons in a distraction-free view. Press **R** for a fresh selection. |
| **Explore new lessons** | Browse 250 original reflections inspired by 25 people, including Daniel Kahneman, Dale Carnegie and Ray Dalio. Press **P** to browse by person, **N** for context, **E** to personalize or **A** to adopt. |
| **Search lessons** | Type a phrase, or enter **@** in the empty search field to filter by category. Preview with the arrow keys and press **Return** to open a page. |
| **Mind map** | Open the map from lesson search. Move up or down to expand one category at a time. Open a lesson alongside the map, or drag lessons between categories. **Esc** takes you back one step at a time. |

## Keyboard essentials

| Action | Lessons | Diary |
| --- | --- | --- |
| New page from Home | L | J |
| Search from Home | ⇧L | ⇧J |
| Search while typing | ⇧⌘L | ⇧⌘J |
| Open notebook | ⌘L | ⌘J |
| Start another page | ⌘Return | ⌘Return |
| Previous or next | ⌘[ or ⌘] | ⌘[ or ⌘] |

Press **⌘K** to find a command, **⌘/** for shortcuts or **⌘0** to go straight home. **⌘Z** and **⇧⌘Z** undo and redo changes, including moving or deleting lessons.

## Install on a Mac

Tenet runs on Apple silicon and Intel Macs with macOS 12 or later. No account is required.

1. Download **Tenet-Mac.zip** from the [latest release](https://github.com/shk03/Tenet/releases/latest) and unzip it.
2. Drag **Tenet.app** into Applications. This build is locally signed and has not been notarized by Apple. If macOS blocks the first launch, see [Apple’s guidance](https://support.apple.com/en-us/102445) and the included **Start Here.txt**.
3. Try the interactive guide in its temporary practice library. Reopen it anytime with **⇧⌘T**.

A fresh library includes six fictional sample lessons and an empty diary. Remove untouched examples under **Settings → Manage starter lessons**. Your daily selection starts when you write or adopt a lesson.

## Where your writing lives

Writing, searching, reading and organizing work offline. The downloaded app saves its library and snapshots in `~/Library/Application Support/Tenet Shared/`. The personal build from source uses `~/Library/Application Support/Tenet/`. These are separate libraries on the same Mac.

**Backups contain private writing.** The local files are unencrypted. Use **Settings → Export JSON backup** to save a copy somewhere private. A backup includes diary entries and Trash. Restoring one replaces the current library.

**Smart grouping is optional and off by default.** If you connect your own OpenAI API key, Tenet can send lesson text and category names to OpenAI to suggest where a lesson belongs. Diary entries are excluded. The key stays in macOS Keychain and API usage may incur charges. See the [smart grouping guide](work/Tenet/README.md#smart-grouping) for details.

## Build from source

On a Mac with the Xcode Command Line Tools installed, run the following from the repository root.

```sh
work/Tenet/build.sh
```

The build produces a locally signed personal app at `outputs/Tenet.app`, a universal shareable package at `outputs/Tenet-Mac.zip` and a source archive at `outputs/Tenet-Source.zip`. Later builds verify and archive the previous version before replacing it. The macOS shell uses Objective-C, AppKit and WebKit. The interface uses HTML, CSS and JavaScript with no package installation step.
