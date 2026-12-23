# Ada Alumni website

Plain HTML, CSS and JavaScript. There is no build step.

- Menu, header and footer live in `js/layout.js`. Edit them there once.
- `<head>` is repeated in every page. Keep the copies identical.
- New page: copy an existing one, change the heading and content, then add it to the menu in `js/layout.js`.
- Newsletters in `newsletter/` are standalone email HTML and do not use the shared layout.
- New newsletter: copy `newsletter/template.html` to `newsletter/newsletterYYYY-N.html`, then replace `YYYY`, `N` and the `[bracketed]` text.
