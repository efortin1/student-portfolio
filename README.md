# Student Portfolio

A student portfolio built from the [AstroWind](https://github.com/onwidget/astrowind) template, with the profile and project organization inspired by [Academic Pages](https://github.com/academicpages/academicpages.github.io).

## Run locally

Install Node.js 22.22.3 or newer. In this folder, run

    npm ci
    npm run dev

Open the local address printed in the terminal. Run `npm run build` to generate the static site in `dist/`. Use `npm run preview` to preview that build.

## Personalize

- Edit `src/data/portfolio.ts` to change your name, school, field, bio, interests and GitHub URL.
- Replace `public/resume.pdf` with your résumé PDF. Keep the filename or update the `resume` field.
- For a photo, place it in `public/images/` and set `image` to `images/profile.jpg`. Update `initials` for the illustrated placeholder.
- Add a project by copying an entry in `projects`. Give it a unique URL-friendly `slug`, choose a status of Finished, In progress or Past, and optionally add full `repository` and `demo` URLs. The portfolio, filters and detail pages update automatically.
- To use a project screenshot, add the image to `public/images/` and set the project's optional `image` field to a path such as `images/project.jpg`.
- The first three projects appear on the home page. Reorder the entries to change the selection.
- Add or remove entries in `interests` to update the interests page.

## Publish on GitHub Pages

Create a GitHub repository and upload the contents of this folder to its `main` branch, including the hidden `.github` folder. In the repository settings, open Pages and choose GitHub Actions as the source. Run the Publish portfolio workflow from Actions, or push a change to main. The deployment link appears in the workflow run.

The workflow supplies the repository base path automatically. For a custom deployment, set `SITE_BASE` to the URL path (for example `/my-repo`) and `SITE_URL` to the site origin when building. Local builds default to the root path.

## Template attribution

AstroWind is distributed under the MIT license. See LICENSE-ASTROWIND.md for the original license.
