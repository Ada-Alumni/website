# Ada Alumni website

Hosted on GitHub Pages, which builds it with Jekyll.

- Menu, header, footer and `<head>` live in `_layouts/default.html`. Edit them there once.
- Each page holds only its heading (between the `---` lines) and its content.
- New page: copy an existing one, then add it to the menu in `_layouts/default.html`.
- Newsletters in `newsletter/` are standalone email HTML and do not use the layout.

Opening a page file directly no longer shows the menu or styling. To preview locally,
install Jekyll (`gem install jekyll`) and run `jekyll serve`.
