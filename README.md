# Gaurav Bhagwat - Data Analytics Portfolio

Welcome to the source code for my personal Data Analytics Portfolio! This website serves as a live, interactive showcase of my data science projects, technical skills, and professional experience.

🌐 **Live Website:** [https://DevilGB07.github.io/gaurav-portfolio/](https://DevilGB07.github.io/gaurav-portfolio/)

## 🚀 Features & Architecture

This portfolio is built with a unique, lightweight "serverless" architecture designed specifically for easy content management without needing a complex backend database.

- **Dynamic CMS via Google Sheets:** Project cards are not hardcoded. The website uses **PapaParse** and the `fetch()` API to read directly from a published Google Sheet in real-time. To add a new project, I simply add a row to the spreadsheet, and the website updates instantly.
- **Serverless Contact Form:** The "Initialize Connection" form at the bottom of the page is powered by **Web3Forms**. It captures user submissions and forwards them directly to my email without requiring a custom Node.js/PHP backend.
- **Cloud-Hosted Resume:** The resume download link points directly to a Google Drive file, ensuring that the latest version of my resume is always available without needing code commits.
- **Responsive 3D UI:** Built with raw HTML/CSS/JS, featuring **Vanilla-Tilt.js** for 3D card hover effects, **GSAP** for smooth scroll animations, and **Three.js** for the interactive particle background.
- **Live Data Visualizations:** Integrated with **Chart.js** to display mock dashboard analytics natively in the browser.

## 🛠️ Technical Arsenal

- **Frontend:** HTML5, CSS3 (Glassmorphism UI), Vanilla JavaScript
- **Libraries:** PapaParse (CSV parsing), GSAP (Animations), Vanilla-Tilt (3D effects), Three.js (Background), Chart.js (Data Viz)
- **Data/Backend:** Google Sheets API (Database/CMS), Web3Forms (Email routing)
- **Deployment:** GitHub Pages

## 📂 Project Structure

```text
📁 gaurav-portfolio
├── index.html       # The main webpage structure
├── style.css        # Custom CSS variables, themes, and glassmorphism styling
├── script.js        # Logic for fetching sheets, rendering cards, and animations
└── README.md        # This documentation file
```

## 📝 How the Google Sheets CMS Works

If you are a developer looking to replicate the Google Sheets CMS:
1. Create a Google Sheet with headers: `Title`, `Description`, `Category`, `Tags`, `Icon`, `Link`.
2. Go to **Share** and set the spreadsheet to "Anyone with the link".
3. Extract your `SHEET_ID` from the URL.
4. Use JavaScript to fetch the CSV endpoint: `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv`
5. Parse the resulting CSV text using `Papa.parse()` and dynamically render the HTML elements!

---
*Built by Gaurav Bhagwat &copy; 2026*
