# Editing your portfolio

## Files
* index.html — website text, appearance and interactive labs.
* profile.jpg — your portrait.
* resume.pdf — the downloadable résumé.

## Edit locally
Open index.html in Visual Studio Code or a text editor. Save changes, then open
index.html in your browser to preview them. Keep all three files together.

Use Find (Ctrl+F) for these sections

* LINKEDIN_URL — replace the LinkedIn homepage with your full profile URL.
* const projects — project names, summaries and story notes.
* function home() — homepage introduction and interests.
* function experience() — education and experience cards.
* function calculator() and configs — calculator interface and descriptions.
* :root — colors and styling at the top of the file.

Replace profile.jpg or resume.pdf with a new file of the same name to update it.
Project photo uploads inside the site are saved only in the current browser.
To publish a project photo for everyone, put an image beside index.html and
change the art(id) function to return an image for that project, for example
if(id==='plant')return '<img src="plant.jpg" alt="Plant waterer">';
Place this line at the beginning of art(id).

## Publish on GitHub Pages
Use a repository for this standalone version. Upload the contents of this
folder so index.html, profile.jpg and resume.pdf are at the repository root.
In Settings > Pages > Build and deployment, select Deploy from a branch,
then main and /(root), and save. GitHub will show your site URL there.
If your existing repository contains the older Astro site, consider a new
repository for this version to keep the old site available.

For later changes, edit files on GitHub or upload updated files, then commit
to the publishing branch. Pages will rebuild automatically.
Check the résumé for personal details before publishing it publicly.
