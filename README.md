# MyTabsApp

A multi-step tabbed form built with React. Users fill in their profile, pick interests and choose a theme, with validation when moving to the next step.

## Features

- Three tabs: Profile, Interests and Settings
- Prev, Next and Submit navigation
- Validation on **Next**:
  - Name is required
  - Age must be at least 18
  - Email is required and must be in a valid format
  - At least one interest must be selected
- Dark and light options for the Settings card
- Form data is retained while switching between tabs
- Submit is allowed only from the last tab
- Config-driven tabs: each tab defines its name, component and validation

## Tech stack

- React 
- JavaScript (JSX)
- CSS

## Project structure

```
src/
├── App.js
├── App.css
└── components/
    ├── TabForm.jsx     # state, validation and navigation
    ├── Profile.jsx     # name, age and email
    ├── Intrests.jsx    # interest checkboxes
    └── Settings.jsx    # theme selection
```

## Getting started

```bash
git clone https://github.com/Anusri2294/MyTabsApp.git
cd MyTabsApp
npm install
npm start
```

Then open http://localhost:3000.

## Future improvements

- Validate when a tab header is clicked, so steps can't be skipped
- Show the submitted data on screen (Submit currently logs a message to the console)
- Apply the selected theme to the whole app
- Add tests

## Author

Anu Sri, Frontend Developer
