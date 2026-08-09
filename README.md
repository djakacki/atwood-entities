# Women Writers at Work — annotated edition

A static site published with GitHub Pages. The text is Margaret Atwood's 1988
introduction to *Women Writers at Work: The Paris Review Interviews*, exported
from TEI via LEAF-Writer, with people and titles linked to VIAF and Wikidata.

## Files

| Path | What it does |
| --- | --- |
| `index.md` | The page itself: YAML front matter + Markdown. Edit this to change the text. |
| `_config.yml` | Site title, description, and `baseurl`. |
| `_layouts/default.html` | The HTML wrapper every page uses. |
| `assets/style.css` | All styling. |
| `assets/site.js` | Formats speaker labels and page citations; builds the entity index at the foot of the page. |

## Publishing

1. Create a repository on GitHub (public — Pages is free for public repos).
2. Upload these files to the root of the repository.
3. Repository **Settings → Pages**. Under *Build and deployment*, set
   **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`. Save.
4. Wait a minute or two, then reload the Settings → Pages screen for the URL.

### Set `baseurl` correctly

This determines whether the CSS loads.

- Repository named `USERNAME.github.io` → leave `baseurl: ""`.
- Any other repository name → set `baseurl: "/REPO-NAME"` in `_config.yml`.

If the page appears as unstyled black text on white, `baseurl` is the cause.

## Adding more pages

Create another `.md` file in the root with the same front matter block:

```yaml
---
layout: default
title: "Your title"
subtitle: "optional"
author: "optional"
date_written: "optional"
---
```

A file named `parker-interview.md` is served at `/parker-interview`. Entity links
written as `[Name](http://viaf.org/viaf/0000)` are picked up and indexed
automatically — no extra markup needed.

## Working locally (optional)

Not required; GitHub builds the site for you. If you want a local preview:

```bash
gem install bundler jekyll
jekyll serve
```

Then open <http://localhost:4000>.
