# Triply – Group Trip Planner

## Overview

Triply is a group trip-planning application designed to make organizing trips with friends, family, and other travelers easier.

The application brings important trip-planning tools together in one place, allowing users to organize destinations, manage itineraries, track expenses, coordinate group members, and find answers to common travel questions.

Triply was developed as a project for the **Future Business Leaders of America (FBLA) 2026–2027 Mobile Application Development event**.

## Features

### Homepage
- Introduces the Triply application.
- Provides quick access to important planning features.
- Includes destination discovery and navigation.

### Trip Planning
- Create and save trips.
- Enter trip names, destinations, and dates.
- View saved trips through the My Trips dashboard.

### Trip Details and Itinerary
- View individual trip information.
- Organize activities and itinerary details.
- Keep trip plans accessible in one place.

### Budget Tracker
- Track trip expenses.
- Organize costs and budget information.
- Monitor spending throughout the planning process.

### Travel Group
- Manage group member information.
- Organize shared trip responsibilities.
- Use a checklist to keep track of planning tasks.

### FAQ Assistant
- Browse frequently asked travel and planning questions.
- Search for specific answers.
- Explore questions organized into categories.

### Settings
- Customize application preferences.
- Change the application's appearance.
- Save selected preferences.

### Progressive Web App Foundation
- Includes a web app manifest.
- Uses a service worker for caching.
- Supports offline access to cached application pages and resources.

## Technologies Used

- **HTML5** – Application structure and page content.
- **CSS3** – Layout, styling, responsive design, and visual presentation.
- **JavaScript** – Application functionality and interactive features.
- **Local Storage** – Saves trip information and preferences in the browser.
- **Service Workers** – Cache application resources for offline access.
- **Web App Manifest** – Provides application metadata for installation support.
- **GitHub Codespaces** – Development environment.

## Project Structure

```text
TRIPLY/
│
├── index.html
├── plan.html
├── trip.html
├── details.html
├── budget.html
├── group.html
├── faq.html
│
├── css/
│   ├── global.css
│   ├── home.css
│   ├── plan.css
│   ├── trip.css
│   ├── details.css
│   ├── budget.css
│   ├── group.css
│   ├── faq.css
│   └── settings.css
│
├── js/
│   ├── app.js
│   └── settings.js
│
├── assets/
│   ├── triply-icon.svg
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── mountain-scene.svg
│   └── coast-scene.svg
│
├── app.webmanifest
├── sw.js
├── README.md
└── SOURCES.md
```

## How to Run the Application

1. Download or clone the Triply project repository.
2. Open the project folder in Visual Studio Code.
3. Launch the application using a local development server, such as the Live Server extension.
4. Open the provided local URL in a web browser.
5. Navigate through the application using the homepage navigation.

## Data Storage

Triply currently uses browser Local Storage to save application information.

This allows trip information, expenses, group checklist data, and user preferences to remain available when the page is refreshed in the same browser.

**Note:** Local Storage is browser-specific and does not automatically synchronize information between different users or devices. Shared multi-user collaboration would require a backend database and authentication system.

## Project Purpose

Triply was created to simplify group travel planning by bringing multiple planning tools into one organized application.

Instead of relying on separate tools for itineraries, budgets, group organization, and travel questions, users can access these features through one application.

The goal is to make group trips easier to organize, coordinate, and enjoy.

## Credits and Sources

External resources, references, and assets used during development are documented in `SOURCES.md`.