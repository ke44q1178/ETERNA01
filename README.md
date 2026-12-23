# Eternal Lands · Game Resources

All website files are in this folder's root. Open index.html locally or deploy
the folder as a static site.

## Vercel

Use this folder as the project root. vercel.json specifies the root as the
output directory and disables the build command. No build is needed for the
included HTML, CSS, JavaScript and SVG files.

## Maintenance

To regenerate the HTML, edit site-config.json and run node build.cjs.
The siteUrl field enables canonical URLs and a sitemap. Set publisherName and
contactEmail to the actual publisher and contact if available.

Run node test.cjs, node test-game.cjs, node test-ui.cjs and
node test-editorial.cjs to check the site.

The historical screenshot is loaded from Wikimedia Commons and credited
beside the image. Aurora Trails is separate from Eternal Lands.
