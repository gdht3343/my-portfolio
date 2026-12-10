# Priyanka's Portfolio — Week 3

A responsive portfolio website with dynamic project cards, live GitHub repositories, and a saved dark/light theme.

## Features

- Responsive layout and mobile hamburger navigation
- Project cards generated from a JavaScript array
- Project filters: All, HTML/CSS and JavaScript
- Public GitHub repositories loaded using `fetch()` and `async/await`
- Loading and error messages for the GitHub API section
- Dark/light theme toggle saved in `localStorage`

## GitHub account

The repository section currently fetches public repositories for **gdht3343**.

If you use a different GitHub username, change `githubUsername` near the bottom of `script.js`.

## Run locally

1. Download or clone this repository.
2. Open the folder in a code editor.
3. Open `index.html` in a browser. For the most reliable local testing, use a simple local development server.
4. Check the page at a mobile width (around 375px).
5. Test the theme toggle, refresh the page, and confirm your choice remains saved.

## Notes

- The GitHub API endpoint is public and does not require a token for basic public repository data.
- GitHub allows a limited number of unauthenticated API requests per hour, so avoid repeatedly refreshing while testing.
- The live Render website is not changed by editing or pushing these GitHub files.
