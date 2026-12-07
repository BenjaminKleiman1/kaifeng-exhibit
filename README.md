# Site skeleton

A static site: plain HTML, CSS and JavaScript, no build step. It opens straight from
disk by double-clicking `index.html`, and it can be put online for free with GitHub Pages
(see below).

```
index.html     page structure (no content in it)
style.css      all styling
script.js      behaviour: cards, detail view, language switch
data.js        ALL text, entries and sources, in English and Chinese
images/        image files referenced from data.js
```

## Add an entry

1. Open `data.js`.
2. Copy a whole entry block (not a one-line group line), from its `{` down to its closing
   `},` (include the comma), and paste it just above the line
   `// ↑ Paste new entries above this line`. Using groups? That puts the entry in the last
   group. To put it in another group, paste it among that group's entries instead.
3. Give it a new unique `id`, e.g. `"entry-7"`.
4. Fill in the `_en` and `_zh` fields:
   - `title_en` / `title_zh`: the heading
   - `summary_en` / `summary_zh`: one or two sentences, shown on the card (optional:
     leave them `""` and the card shows the first lines of the body instead)
   - `body_en` / `body_zh`: the full text, a list of paragraphs, each on one line:
     `["First paragraph.", "Second paragraph.",]`
   - `sources`: the short source line shown under the text, e.g. `"Laytner 30; Eber 32."`,
     written once for both languages (`""` for none)
5. Save and reload the page. Entries appear in the order they are listed and are
   numbered automatically.

Not translated yet? Leave the `_zh` field as `""` (or the body as `[]`) and the English
text is shown in its place.

In titles, group titles, summaries, body text, captions and sources, `*words*` become italic
(for the title of a book, for example). In body text, captions and sources,
`[link text](https://example.com)` becomes a link.

## Group entries

A group line puts a larger caption above a group of entries. It is one line in the entries
list of `data.js`, and like an entry it ends with `},`:

```
{ group_en: "Group Title 1", group_zh: "分组标题 1" },
```

1. Copy a group line from `data.js` and paste it just above the first entry of the new group,
   as a line of its own (never inside an entry).
2. Change the two titles. Every entry below a group line, up to the next group line, belongs
   to that group. Entries above the first group line are shown without a caption.
3. Save and reload the page.

Groups are numbered I, II, III … automatically, and the entries keep their numbers 01, 02, 03 …
across the groups. To move an entry to another group, cut its whole block (from `{` to `},`)
and paste it below that group's line; the numbers follow the new order by themselves.
No Chinese title yet? Leave `group_zh` as `""` and the English one is shown. A group line with
empty titles, or with no entries below it, shows no caption.
To go back to one plain list, delete all the group lines.

## Add an image to an entry

1. Put the file in `images/`, e.g. `images/my-photo.jpg` (JPG, PNG, WebP or SVG).
2. In the entry, set:
   - `image: "images/my-photo.jpg",` (keep the comma)
   - `image_alt_en` / `image_alt_zh`: a short description of the picture, read aloud by screen readers
   - `image_caption_en` / `image_caption_zh`: caption or credit line shown under it (`""` for none)
   - `image_focus` (optional): the cards crop every picture to the same shape; for a tall picture whose top matters (a face, a title), add `image_focus: "top",` under the image line (`"bottom"`, `"left"` and `"right"` work too, or two percentages, across then down, such as `"50% 20%"`)
3. No image? Use `image: null,` and a tidy empty "Image" box is shown.

Write the path exactly like `images/my-photo.jpg`: no `/` at the start, forward slashes only
(never `\`), and the same capital letters as the file name. File names are case-sensitive on
GitHub Pages: `Photo.JPG` and `photo.jpg` are different files.

Image tips:
- Resize photos to about 1600 px wide and save them as JPG (ideally under 500 KB), so pages
  load quickly on phones. The cards load the same file as the detail view.
- Cards crop pictures to a 3:2 frame; the detail view shows the whole picture on a mat.

## Add a source

The "Sources" list at the bottom of the page comes from `sources: [` near the end of `data.js`.

1. Add the source just above the line `// ↑ Paste new sources above this line`: one source per
   line, as a `"quoted string"` followed by a comma.
2. Write it in Chicago bibliography style, and keep the list in alphabetical order by the first
   word of each source: the first author's or editor's last name (or, with no author, the title,
   skipping A, An or The). The site shows the sources in the order they are written.
   - `*Title*` becomes italic: the whole title (subtitle included) of a book, journal, magazine,
     newspaper or blog.
   - Put the titles of chapters, articles and web pages in curly quotes `“ ”` (copy them from an
     existing source). The period or comma goes inside the closing quote: `“Chapter Title.”`
   - The name of a website itself (e.g. Wikipedia) stays plain: no italics and no quotes.
   - A web address written out in full (`https://...`) becomes a link by itself.
3. Save and reload the page.

Sources are shown exactly as written, in both languages (they are not translated).
No sources? Use `sources: [],` and the section is hidden.

## Change the site title and labels

The `text` block at the top of `data.js` holds the site name, title, subtitle,
introduction, footer and button labels, each in both languages.

Also change the `<title>` line near the top of `index.html` to the real title: link previews
(chat apps, course pages) and search engines read that line, not `data.js`.

## If the page goes blank, shows a red notice, or says "0 entries"

`data.js` is code, so one typing slip stops it loading. Check near your last edit:
- **A missing comma.** Every line inside an entry ends with a comma, except lines ending in `[`
  or `{`; every entry (and every group line) ends with `},`. (An extra comma at the end is fine.)
- **Chinese-keyboard punctuation in the code.** The quotes and commas around the text must be
  English `"` and `,`, not `“ ”` or `，`. Inside the text anything is fine.
- **Enter pressed inside quotes.** Each paragraph (and each source) stays on one line; start a
  new paragraph with a new `"…",` line.
- **A `"` inside the text.** Write `\"`, or use curly quotes `“ ”`.
- A **wrong image path** doesn't blank the page: the "Image" box shows instead. Check the
  spelling and capital letters.
- **An empty plate or a lost entry after adding a group?** The group line must say exactly
  `group_en` and `group_zh` (small letters, with the `_`), and it must be a line of its own
  between two entries.

Press F12 (on a Mac in Chrome: Cmd+Option+J) and open the Console tab to see the line
number of the problem.

## The live site (GitHub Pages)

- Live site: https://benjaminkleiman1.github.io/kaifeng-exhibit/
- Repository: https://github.com/BenjaminKleiman1/kaifeng-exhibit

Every change committed to the `main` branch goes live a minute or two later (press
Ctrl+F5 if the page still looks old).

- **Edit text:** open the file in the repository (usually `data.js`), click the pencil
  icon, make the change, then click "Commit changes".
- **Add or replace images:** open the `images` folder in the repository, click
  "Add file" → "Upload files", drag the files in, then click "Commit changes". A file
  with the same name as an existing one replaces it.
