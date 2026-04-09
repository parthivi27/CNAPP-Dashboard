# CNAPP Dashboard

A dynamic React dashboard with category-based widget management.

## Features
- JSON-driven dashboard with categories and widgets
- Add widgets to any category via modal
- Remove widgets with ✕ button or by unchecking in the modal
- Search all widgets across categories
- Time filter and refresh controls

## How to Run Locally

### Prerequisites
- Node.js v16+ installed ([Download](https://nodejs.org/))

### Steps

1. **Unzip** the project folder
2. **Open terminal** inside the `cnapp-dashboard` folder
3. **Install dependencies:**
   ```
   npm install
   ```
4. **Start the app:**
   ```
   npm start
   ```
5. **Open browser** at: `http://localhost:3000`

## Project Structure

```
src/
  components/
    Widget.js         → Individual widget card
    Category.js       → Category section with widget grid
    AddWidgetModal.js → Modal for adding/removing widgets
  store/
    dashboardData.js  → Initial JSON data (categories + widgets)
    useDashboard.js   → State management hook (add/remove)
  App.js              → Main app
  App.css             → All styles
```

## How to Add a New Category
Edit `src/store/dashboardData.js` and add a new object to the `categories` array:
```json
{
  "id": "my_category",
  "name": "My New Category",
  "widgets": []
}
```
