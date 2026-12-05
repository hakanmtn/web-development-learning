# 06 Tables, Comments & Hard Returns

Course time 00:53:46–01:07:14

## [Tables for tabular data](https://master.dev/courses/web-development-v3/tables-comments-hard-returns/?t=0)

Use a table when each row is a record and the columns describe the same fields across records. In a support ticket list, one row can show the subject and status of one ticket. The browser aligns the cells into columns. Use CSS for page layout and for the table's spacing and borders.

| Element | Role |
| --- | --- |
| `table` | Wraps the whole table. |
| `caption` | Names the table. |
| `thead` | Groups the header rows. |
| `tbody` | Groups the data rows. |
| `tr` | A table row containing cells. |
| `th` | A header cell. Add `scope="col"` to identify a column header explicitly. |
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

Put a comment between `<!--` and `-->`. The browser does not render it as page content, and it remains readable in the HTML source. Use it to record context the markup cannot convey on its own.

```html
<!-- Status names match the filters on the ticket list. -->
```

## [Source newlines, line breaks and paragraphs](https://master.dev/courses/web-development-v3/tables-comments-hard-returns/?t=543)

With default whitespace handling, pressing Enter in the source inside a paragraph typically produces a space in the rendered text. Mark up separate paragraphs with separate `<p>` elements. For a meaningful line break inside one block, as in a mailing address or a poem, use the void element `<br>`. Use CSS margins to set the spacing between paragraphs.

```html
<p>Your ticket is open.</p>
<p>You'll receive an email when the status changes.</p>
<p>Support desk<br>42 Example Street</p>
```

## Lesson quiz review

| Question | Answer |
| --- | --- |
| What does `tr` stand for? | Table row. |
| What does `thead` do? | It groups the rows containing column headings. Use `th` for each heading cell. |
| How do you write an HTML comment? | `<!-- comment text -->`. |
| How do you mark up two separate paragraphs? | Use a separate `<p>` for each paragraph. |
| Why does semantic HTML help accessibility? | Native elements expose meaning and structure to assistive technology. |

[Course reference — Types of Tags](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/types-of-tags) · [MDN — HTML line break element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/br)
