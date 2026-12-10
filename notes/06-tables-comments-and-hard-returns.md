# 06 Tables, Comments & Hard Returns

Course time 00:53:46–01:07:14

## [Tables for tabular data](https://master.dev/courses/web-development-v3/tables-comments-hard-returns/?t=0)

A table fits data where each row is a record and the columns describe the same fields across records. In a support ticket list, one row can show the subject and status of one ticket. The browser aligns the cells into columns. CSS handles page layout, table spacing, and borders.

| Element | Role |
| --- | --- |
| `table` | Wraps the whole table. |
| `caption` | Names the table. |
| `thead` | Groups the header rows. |
| `tbody` | Groups the data rows. |
| `tr` | A table row containing cells. |
| `th` | A header cell. `scope="col"` explicitly identifies a column header. |
| `td` | A data cell. |

```html
<table>
  <caption>Support tickets</caption>
  <thead>
    <tr>
      <th scope="col">Subject</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Password reset</td>
      <td>Open</td>
    </tr>
  </tbody>
</table>
```

## [Semantic markup](https://master.dev/courses/web-development-v3/tables-comments-hard-returns/?t=222)

Semantic HTML uses elements that describe the role of the content. An `h1` identifies the main heading, and a `th` identifies a header cell. With native table structure, a screen reader can announce that “Open” belongs to the “Status” column as the user navigates the cells.

## [HTML comments](https://master.dev/courses/web-development-v3/tables-comments-hard-returns/?t=317)

An HTML comment goes between `<!--` and `-->`. The browser does not render it as page content, and it remains readable in the HTML source. I can use comments to document context the markup cannot convey on its own.

```html
<!-- Status names match the filters on the ticket list. -->
```

## [Source newlines, line breaks and paragraphs](https://master.dev/courses/web-development-v3/tables-comments-hard-returns/?t=543)

With default whitespace handling, pressing Enter in the source inside a paragraph typically produces a space in the rendered text. Separate paragraphs have their own `<p>` elements. The void element `<br>` creates a meaningful line break within one block, such as a mailing address or a poem. CSS margins control spacing between paragraphs.

```html
<p>Your ticket is open.</p>
<p>You'll receive an email when the status changes.</p>
<p>Support desk<br>42 Example Street</p>
```

## Table rows and meaningful headers

The table structure describes the relationship between records. The header cells define the columns and every body row contains the values for one record. For my IT support examples, a ticket's subject and status belong in the same row. The scope attribute makes the header relationship explicit. CSS can later add spacing, borders, or alternating backgrounds. A screen reader can use the table semantics to announce the relevant column along with the cell value.

```html
<table>
  <caption>Ticket summary</caption>
  <thead>
    <tr><th scope="col">Ticket</th><th scope="col">Status</th></tr>
  </thead>
  <tbody>
    <tr><td>Login</td><td>Open</td></tr>
    <tr><td>Email</td><td>Resolved</td></tr>
  </tbody>
</table>
```

For example, Open belongs to the Status column and the Login record. The cells have semantic meaning even before any styling is added.

## Whitespace, line breaks and comments

HTML source can be formatted with spaces and indentation to make it easier to read. By default adjacent whitespace in a paragraph is collapsed into a space during rendering, so a source newline alone does not start a visible new line. Two p elements represent two separate paragraphs, and a br expresses a line break within the same block of content. HTML comments are visible in the source, which makes them suitable for implementation context. Sensitive information should stay out of those comments. The lesson also shows the old marquee tag as a historical example of presentation that is better handled with CSS.

**Practice.** Inspect the table and find the header and body rows in the DOM. A separate row added to tbody becomes another record.

## Lesson quiz review

| Question | Answer |
| --- | --- |
| What does `tr` stand for? | Table row. |
| What does `thead` do? | It groups the rows containing column headings. Each heading cell is a `th`. |
| How do you write an HTML comment? | `<!-- comment text -->`. |
| How do you mark up two separate paragraphs? | A separate `<p>` for each paragraph. |
| Why does semantic HTML help accessibility? | Native elements expose meaning and structure to assistive technology. |

[Course reference — Types of Tags](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/types-of-tags) · [MDN — HTML line break element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/br)
