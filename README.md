# TA Feedback Website Prototype

A GitHub Pages-ready prototype for anonymous student feedback about teaching assistants.

## Included

- Three-step feedback flow modeled after the reference application
- TA dropdown
- Seven 1–5 rating sliders
- Two written-response prompts
- One response per TA per browser in prototype mode
- Local demo storage so the prototype works without a backend
- Instructor dashboard with averages, bars, and written responses
- `apps-script/Code.gs` starter for saving responses to Google Sheets

## Run locally

Open `index.html` directly, or use a local server such as VS Code Live Server.

## Google Sheets connection

The prototype currently stores demo submissions in browser `localStorage`. Deploy `apps-script/Code.gs` as a Google Apps Script web app and connect its URL in `app.js` for real submissions. Before launch, duplicate-prevention should be moved server-side; browser storage alone cannot prevent repeat submissions across devices.

## Customize

- Edit TA options in `index.html`.
- Edit colors and typography in `style.css`.
- Edit rating questions in `index.html` and the `ratings` array in `app.js`.
- Edit dashboard metrics in `dashboard.js`.
