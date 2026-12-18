# Roman Ustinov

Personal site built with Eleventy. Use Node.js 24 and run `npm ci`, then
`npm start` for live reload or `npm run build` to generate `_site/index.html`.

Edit the page in `src/index.njk`. Eleventy inlines the stylesheet and renders
the landscape from `src/_data/ridges.js` during the build. The production
page needs no scripts, web fonts or external assets.

## Publishing

When ready to make the page public, choose **GitHub Actions** under
**Settings → Pages → Build and deployment**. Under **Actions**, select
**Publish to GitHub Pages → Run workflow** on main. Repeat for each release.
Pushing commits alone does not publish the site.

Private source repositories require a plan with private-repository Pages
support. Review the contact information before publishing.
