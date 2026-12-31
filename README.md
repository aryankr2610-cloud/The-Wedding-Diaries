# Avinash weds Diksha

Static wedding invitation website for the April 16–19 celebrations in Ranchi, Jharkhand.

## Publish on GitHub Pages

1. Use the public repository `aryankr2610-cloud/The-Wedding-Diaries`.
2. Open PowerShell in this folder and push the website:

   ```powershell
   git remote add origin https://github.com/aryankr2610-cloud/The-Wedding-Diaries.git
   git add .
   git commit -m "Prepare wedding invitation website"
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
   The repository already includes its deployment workflow, so you do not need to choose a suggested template.
4. The workflow deploys the site after each push to `main`. You can also run it manually from the **Actions** tab. Once it finishes, share:

   `https://aryankr2610-cloud.github.io/The-Wedding-Diaries/`

The invitation, stylesheet, script, and licensed music file are deployed together. The flowchart reference image is excluded.
