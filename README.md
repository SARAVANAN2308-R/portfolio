# ⚡ Saravanan R — Elegant & Futuristic Dynamic Portfolio

A professional, feature-rich, high-performance portfolio website designed specifically for an engineering mind transition from EEE to Full-Stack Development.

Built with a **single-source-of-truth dynamic architecture**, allowing updates to be made in a single file without modifying layout, design, or rendering code.

---

## 📂 Project Architecture

```
portfolio/
├── index.html          # Core layout, SEO configuration, and structure
├── css/
│   ├── style.css       # Layouts, variables (dark/light), typography, theme setups
│   └── animations.css  # Soft hover animations, glow pulse, reveals, and floaters
├── js/
│   ├── data.js         # 🛠️ THE ONLY FILE YOU NEED TO EDIT TO UPDATE CONTENT
│   ├── renderer.js     # Orchestrates DOM generation using variables from data.js
│   ├── particles.js    # Interactive floating particles backdrop canvas
│   ├── chatbot.js      # Intelligent AI assistant referencing profile data
│   └── main.js         # Handles system theme toggling, scroll events, form modals
├── assets/
│   ├── images/         # Place your screenshots here (e.g. helios.png, myapp.png)
│   └── resume/         # Place your resume PDF here (Saravanan_R_Resume.pdf)
└── .gitignore          # Keeps your git tracking clean
```

---

## 🚀 How to Customize Your Portfolio

### 1. Update Content (Projects, Skills, Education)
Open [data.js](file:///c:/Users/sara2/.antigravity/portfolio/js/data.js) in VS Code. All variables are self-explanatory.
* To add a **new project**, add an object to the `projects` array.
* To add a **new skill**, append it to the corresponding category in the `skills.categories` list.
* Modify the `achievements`, `experience`, or `timeline` arrays to reflect new achievements.

### 2. Add Project Images
Create an `assets/images/` folder inside your portfolio folder and place your project images inside:
1. Save your MyApp screenshot as `myapp.png` in `assets/images/`.
2. Save your Helios V-Core Matrix screenshot as `helios.png` in `assets/images/`.

### 3. Add Your Resume
Create an `assets/resume/` folder and place your resume PDF there. Rename it to `Saravanan_R_Resume.pdf` or update the path link inside `data.js`.

---

## 🌐 How to Deploy to GitHub Pages (FREE)

Once you are happy with the changes, pushing to GitHub is incredibly easy:

1. Open your terminal in this workspace folder.
2. Initialize Git:
   ```bash
   git init
   ```
3. Add files and make your first commit:
   ```bash
   git add .
   git commit -m "Initial commit of futuristic portfolio"
   ```
4. Create a new repository on GitHub (keep it public).
5. Link your local repo to GitHub and push:
   ```bash
   git remote add origin https://github.com/SARAVANAN2308-R/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```
6. On GitHub, go to **Settings** > **Pages**.
7. Under **Build and deployment**, set Source to **Deploy from a branch**.
8. Select the `main` branch and `/ (root)` folder, then click **Save**.
9. Within 1-2 minutes, your website will be live at `https://SARAVANAN2308-R.github.io/your-repo-name/`!

---

## ✨ Features Built For You
* **Interactive AI Chatbot (`Sara`)**: Built specifically to read your `data.js` and answer recruiter questions about your skills, projects, background, and availability.
* **Dark & Light Mode Switcher**: Seamless theme changing using CSS custom variables.
* **Particle canvas backdrop**: Interacts gently with the visitor's cursor.
* **Responsive Layout**: Designed to look stunning on both mobile devices and large monitors.
