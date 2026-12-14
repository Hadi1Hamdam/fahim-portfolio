# F4HIM Portfolio Website

A responsive two-page static website built with HTML, CSS, JavaScript and Bootstrap 5.

## Project structure

```text
F4HIM-Portfolio/
├── index.html
├── services.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── f4him-logo.jpg
│   ├── f4him-mark.jpg
│   ├── slide-01.jpg ... slide-07.jpg
│   └── gallery-01.jpg ... gallery-03.jpg
└── videos/
```

## Before publishing

1. Open `index.html` and `services.html`.
2. Replace `ADD_OWNER_EMAIL_HERE` in the `mailto:` links with the owner's actual email address.
3. Keep your existing social profile URLs in the four social cards in `index.html`.
4. Review the seven carousel items. The first four are supplied portrait photos; the final three are supplied behind-the-scenes/editor-interface screenshots.
5. Replace the initial gallery screenshots with finished work samples when available.
6. If the owner supplies an MP4, place it in `videos/` and add a `<video>` element to the gallery page.

## Run locally

Open the folder in VS Code and use Live Server to launch `index.html`.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root (so `index.html` is at the root).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.

No backend or build process is required.
