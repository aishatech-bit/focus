# Stay Focus — JSS Student Survey

A responsive static HTML/CSS/JavaScript survey starter for the Stay Focus research initiative.

## Files
- `index.html` — survey page and questions
- `styles.css` — responsive design
- `script.js` — progress, validation and Formspree submission
- `privacy.md` — privacy notice source (also create a `privacy.html` page before launch if you want a clickable privacy page)

## Formspree configuration

The form is configured with the Formspree endpoint `https://formspree.io/f/mqpbjkzj1`.

Test with a non-sensitive sample response before sharing the survey. Check the Formspree dashboard and inbox for delivery; email notifications and submission storage depend on your Formspree plan and account settings. Do not put an email password or private API key in the website.

## Local preview
Open `index.html` in a browser. Submission is intentionally disabled until the real Formspree endpoint is added.

## Deploy on Vercel
1. Extract the ZIP.
2. Create a GitHub repository, for example `stay-focus-survey`.
3. Upload `index.html`, `styles.css`, `script.js` and `privacy.html` (if created) to the repository root.
4. Push/commit the files.
5. Sign in at https://vercel.com/ and choose **Add New → Project**.
6. Import the GitHub repository.
7. Framework preset: **Other**. Build command: leave blank. Output directory: leave as default/root (or `.` if requested).
8. Deploy. Vercel will provide a URL.
9. Test the deployed form on a phone and computer before distributing it.

You can also deploy by dragging the project folder into Vercel's deployment workflow if available.

## Privacy and child safeguarding — required before launch
- Get permission from participating schools and the appropriate parent/guardian permission, plus the student's voluntary assent.
- Do not recruit children or collect responses before the required permissions are in place.
- This form does not request names, phone numbers, exact addresses, school names or social handles. Tell students not to put personal information in optional text answers.
- Restrict access to the Formspree dashboard and mailbox. Avoid forwarding raw responses. Set a retention period and delete data when no longer needed.
- Check the current Nigeria Data Protection Act requirements and whether an ethics review is required for your intended research. This starter notice is not legal advice.

## Note about email
Formspree normally sends a notification and provides a submissions dashboard; it does not mean every response is guaranteed to arrive in the inbox. Verify the form and test delivery. Keep the dashboard as the source of truth.
