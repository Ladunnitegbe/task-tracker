# UI Redesign

## What changed

- Replaced the basic task table with individual task cards to make tasks easier to scan.
- Added a Plasma-style visual design with a light background, blue accents, rounded controls, and consistent spacing for a cleaner interface.
- Added a header, page heading, task-count summary, status labels, and footer to give the page clearer structure and task context.
- Added responsive layout rules so navigation and task actions fit on small screens.
- Kept the existing task operations: adding, editing, deleting, completing, and filtering tasks.

## AI tools and prompts

### AI tool(s)

- **Tool:** Claude
- **Purpose:** Used for the main redesign

- **Tool:** ChatGPT Codex
- **Purpose:** Used for editing the folder directly in VS Code

### Prompt(s)

1. I want you to work as a frontend developer, adjust the styles in the App.css to match the picture and these instructions below

This is the Plasma Task Tracker design. It's a clean, minimal dashboard with a light background and blue accents.

Here are the design details you can share with your group.

## 1. Layout

The design has five main sections:

1. Top navigation: Logo on the left, Tasks and Details & Settings on the right.
2. Page heading: "Your Tasks" with a short description.
3. Task summary: Total, Completed and Pending task counts.
4. Add task section: A long input field and a blue Add Task button, followed by All, Pending and Completed filters.
5. Task list: White task cards showing a checkbox, task title, time, status and dropdown arrow.

There is also a small footer at the bottom.

## 2. Colours

Here is a suggested colour palette based on the screenshot:

| Element | Colour | Hex code |
| ---------------- | ---------- | --------- |
| Main background | Light grey | `#F5F6FA` |
| Task cards | White | `#FFFFFF` |
| Primary buttons | Blue | `#438BF5` |
| Main text | Dark navy | `#263445` |
| Secondary text | Grey | `#A0A5AE` |
| Completed status | Green | `#20C875` |
| Pending status | Light grey | `#F0F1F3` |
| Borders | Soft grey | `#E6E8ED` |

## 3. Fonts

Use Inter or Arial.

- Main heading: 24px, bold.
- Task titles: 14px, bold.
- Navigation: 12px.
- Description: 11px.
- Status labels: 10px.

## 4. Spacing

Keep the spacing simple and consistent:

- Main content width: approximately 680px.
- Space between sections: 16–24px.
- Padding inside task cards: 16px.
- Space between task cards: 10px.
- Rounded corners: 12px.
- Input and button height: approximately 42px.

Layout:

- Top navigation with the app logo.
- "Your Tasks" heading.
- Summary showing total, completed and pending tasks.
- Add task input and button.
- All, Pending and Completed filters.
- Task cards showing the checkbox, title, time and status.
- Simple footer

make necessary comments at the top of each section to explain changes made.
share the App.css file that is updated and App.jsx if updated. However, do not add any new functionality right now. Only styles are to be changed

2. Work as a frontend developer. Create a separate App.css file, move the styles into this file, and update App.jsx. Send me the code for each file separately; don't add any new styles or new functionality. Allow me to test before we move to the next steps

3. /* ---------------------------------------------------------
   1. GLOBAL / PAGE BASE
   Replaces the old Times New Roman + fixed 900px layout with
   Inter (Arial fallback) on a light grey page.
   --------------------------------------------------------- */

shorten this to Explain WHY, not what.

4. I need to do this now.

Add a REDESIGN.md: what you changed and why, the AI tools and prompts you used, 

first create the file and say what has changed only. I would add AI tools and prompts myself, you can add a template that I would edit for that

### How I checked the AI's code

- I reviewed the changes in App.jsx and App.css, then ran the app and checked that tasks displayed correctly and the add, edit, delete, complete, and filter actions still worked. I also checked the layout on a narrow screen using Chrome developer tools.

### One thing the AI got wrong

- Claude created the App.css file with comments writing out the styles it made as comments, meaning it was stating what it did and not why. I took each comment and prompted for shorter comments that showed whys for each session.
