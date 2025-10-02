# Metric Interior Designs ✨

A responsive, multi-page website for an interior design brand showcasing services, projects, and contact forms. Built with semantic HTML, modular CSS, and lightweight JavaScript for interactivity.

- 🌐 Live Demo: [metricinteriordesigns.netlify.app](https://metricinteriordesigns.netlify.app/)
- 🖼️ Focus: Clean design, accessibility, and simple client-side enhancements

## 📖 Overview
Metric Interior Designs presents a sleek portfolio-style site that helps visitors explore the brand, view curated projects, and reach out via a contact form. It includes dedicated pages for About, Projects, Contact, Login, and Signup, with consistent navigation and footer across the site.

## 🧭 Pages
- `index.html` – Landing page with hero, highlights, and an image carousel
- `About_Page.html` – Company story, process, and values
- `projects.html` – Image gallery with a lightbox viewer
- `Contact_Page.html` – Contact form with client-side validation
- `LogIn_Page.html` – Login form (noindex for SEO)
- `SignUp_Page.html` – Signup form with confirm password (noindex for SEO)

## 🗂️ Project Structure
```
.
├── index.html
├── About_Page.html
├── projects.html
├── Contact_Page.html
├── LogIn_Page.html
├── SignUp_Page.html
├── css/
│   ├── landing-page.css        # Home page styles
│   ├── About_Page.css          # About page styles
│   ├── projects.css            # Projects gallery & lightbox
│   ├── Contact_Page.css        # Contact form styles
│   ├── Login.css               # Login page styles
│   └── SignUp.css              # Signup page styles
├── javascript/
│   ├── nav.js                  # Mobile navigation toggle (hamburger)
│   ├── carousel.js             # Landing page carousel
│   ├── gallery.js              # Projects lightbox logic
│   └── forms.js                # Simple form validation
└── images/                      # Brand assets & gallery images
```


## ✨ Features
- 📱 Responsive layout with mobile-first CSS and hamburger navigation
- 🖼️ Projects gallery with lightbox experience
- 🔁 Lightweight image carousel on the landing page
- ✅ Client-side form validation for better UX
- ♿ Accessible semantics, labels, and ARIA where appropriate
- 🔎 Basic on-page SEO meta tags (OG/Twitter; auth pages set to noindex)


## 🧰 Tech Stack
- HTML5 + CSS3 (vanilla, page-scoped styles)
- JavaScript (no framework; feature-based modules)
- Asset pipeline: none required (static site)

## 🚀 Getting Started (Local)
1. Clone or download this repository.
2. Open `index.html` directly in your browser.
   - All assets use relative paths—no build step needed.

## 🌍 Deployment
- Hosted on Netlify: [metricinteriordesigns.netlify.app](https://metricinteriordesigns.netlify.app/)
- Any static hosting works (GitHub Pages, Vercel, etc.). Just upload the folder or connect the repo.

## 🔒 Notes on SEO
- Public pages include descriptive meta tags and Open Graph/Twitter tags.
- Auth-related pages (`LogIn_Page.html`, `SignUp_Page.html`) include `noindex, nofollow` to avoid indexing.

## 🤝 Contributing
Issues and suggestions are welcome. Feel free to open an issue or submit a PR.

## © License
© Metric Interior Designs. All rights reserved.

