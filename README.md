# Dante Kalise — Academic Website (`dkalise.github.io`)

A minimalistic, zero-dependency static academic website migrated from `www.dkalise.net` for free hosting on **GitHub Pages** (`https://dkalise.github.io`).

## Structure

```text
dkalise.github.io/
├── index.html               # Home: bio, research, news, projects, editorial, talks
├── team.html                # Team: current members, visitors, alumni
├── publications.html        # Publications page with instant search & category filters
├── applicants.html          # Information for prospective applicants
├── contact.html             # Office address, email, and academic profiles
├── data/
│   └── publications.js      # Structured list of all publications (easiest place to add new papers)
├── assets/
│   ├── css/style.css        # Minimalistic modern academic stylesheet
│   ├── js/main.js           # Mobile navigation menu
│   ├── js/publications.js   # Publications rendering, search & filters
│   └── images/              # Profile photo, favicon, and team member photos
└── .nojekyll                # Disables Jekyll processing on GitHub Pages
```

## How to Publish on GitHub Pages (Free, No Domain Fees)

1. Go to [github.com/new](https://github.com/new) while signed into your `dkalise` account.
2. Create a **Public** repository named exactly: **`dkalise.github.io`** (do not initialize with a README).
3. In Terminal, push this folder to your new repository:
   ```bash
   cd ~/Desktop/dkalise.github.io
   git init
   git add .
   git commit -m "Initial academic website"
   git branch -M main
   git remote add origin https://github.com/dkalise/dkalise.github.io.git
   git push -u origin main
   ```
4. On GitHub, open **Settings → Pages** and confirm **Source** is set to `Deploy from a branch` (`main` / `/ (root)`).
5. Within 1–2 minutes, your site will be live at **`https://dkalise.github.io`** with automatic HTTPS — completely free forever.

## How to Update Content

- **Add a publication:** Edit `data/publications.js` and add a new object at the top of `preprints` or `"peer-reviewed"`.
- **Add news or a talk:** Edit `index.html` under the `#news` or `#talks` sections.
- **Add a team member:** Save their photo in `assets/images/` and add an `<article class="member-card">` block in `team.html`.
- **Preview locally before pushing:** Run `python3 -m http.server 8000` inside this folder and visit `http://localhost:8000`.
