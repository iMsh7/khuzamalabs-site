# khuzamalabs.com

The Khuzama Labs website: Arabic (`index.html`, `products.html`, `about.html`, `contact.html`) and English (`*-en.html`, `en.html`).

The pages, `style.css` and `site.js` at the top level are generated. Edit the files in `src/`, then run:

    node src/build.js

`links.html` and `links-en.html` are the page for the social profiles. Nothing in the menus links to them.

The contact form posts to a Google Apps Script in our own Google Sheet. Its code is `tools/contact-form.gs`; its public address is `FORM` in `src/build.js`.

Links have no `.html`: GitHub Pages serves `about.html` at `/about`. To test locally, use a server that does the same.

To add an app, add it to `APPS` in `src/build.js` and put its icon and screenshots in `img/`. Released apps only.

Khattit has support and privacy pages only (`khattit/`, text in `src/khattit.js`). The app opens these links, so never rename them. When it is released, also add it to `APPS`.

Fonts: Alexandria, SIL Open Font License.
