# Optional personal web app

The downloadable HTML works without an account. For a personal web app that keeps your study records in Google Apps Script User Properties, build the project with Node.js 24.

1. Run `npm ci` and `npm test` in the repository root.
2. Create a project at [Google Apps Script](https://script.google.com/home) and replace the starter code in `Code.gs` with the full contents of `dist/RailPrep.gs`. Save it. The build embeds the UI in the script.
3. Choose **Deploy → New deployment → Web app**. Select **Me** for execution and **Only myself** for access. If the private option is unavailable, keep using the offline file.
4. Open the deployment URL with the same Google account. Use the profile menu to import an existing JSON backup if needed.

The script stores compressed records and checks a version number before writing. If another tab has saved a newer version, export a backup before reloading. The local adapter tests simulate Google services. They do not perform a live deployment.
