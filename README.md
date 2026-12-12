# Priyanka's Portfolio — Week 4

A responsive portfolio built with HTML, CSS and JavaScript.

## Features
- Responsive layout and mobile navigation
- JavaScript project cards and category filters
- Public GitHub repositories fetched with the GitHub REST API
- Loading and error messages for repository requests
- Dark/light theme saved with `localStorage`
- Contact form with name, email and message validation
- Accessible labels, field-level errors and live status announcements
- Keyboard skip link and visible focus indicators
- SEO page title and meta description

## Contact form note
The form validates input and displays a success message in the browser. It does not send messages to an email inbox. A form backend is required for that.

## GitHub account
The repository section fetches public repositories for `gdht3343`. Change `githubUsername` in `script.js` if needed.

## Test the website
1. Open `index.html` in a browser (a local development server is recommended).
2. Try submitting the contact form empty, with an invalid email, and with a message shorter than 20 characters.
3. Submit valid sample details and check the success message.
4. Navigate using Tab and Enter.
5. Test the mobile menu, project filters, GitHub section and theme toggle.
6. Refresh and check that the selected theme remains saved.

## Lighthouse
Run Lighthouse in Chrome DevTools. Review Accessibility and SEO, including contrast, keyboard focus, labels, page title and meta description. Scores can vary by environment; fix any remaining warnings shown by your audit.

## Deploy with GitHub Pages
1. Push the files to the `main` branch.
2. Open the repository and go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish and copy the live URL shown on the Pages screen.
6. Open the live URL on your phone and test it.

Add your deployed URL here: `YOUR_GITHUB_PAGES_URL`

## Screenshot
Add a screenshot of your deployed site to this repository, for example as `screenshot.png`, then include it here:
`![Portfolio screenshot](screenshot.png)`

## What I learned
- Client-side form validation and useful error messages
- Keyboard navigation and accessibility improvements
- ARIA attributes for announcing form errors and success
- Checking accessibility and SEO with Lighthouse
- Deploying a static website using GitHub Pages
