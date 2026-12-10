# 04 Common HTML Tags

Course time 00:36:09–00:48:39

HTML elements describe what the browser is dealing with. A link gives it a destination, a button provides a control, and a list tells it how items are grouped. Generic containers are useful for grouping content for styling or scripting.

## [Links and buttons](https://master.dev/courses/web-development-v3/common-html-tags/?t=52)

An anchor, `<a>`, becomes a hyperlink when it has an `href`. The browser displays the contents of the anchor and navigates to the destination when the user activates it. The destination can be a relative URL such as `details.php?id=2` or an absolute URL starting with `https://`.

A `<button>` is a control for an action, such as closing a ticket. The browser gives it native focus and keyboard activation. `type="button"` works for an action connected to JavaScript. `type="submit"` submits a form.

## [Grouping with div and span](https://master.dev/courses/web-development-v3/common-html-tags/?t=133)

A `<div>` is a generic container for grouping content. It displays as a block by default. In a support ticket card, a `div` can group the ticket link and its details so CSS can style them together.

A `<span>` is a generic container that stays in the flow of the surrounding text by default. For example, I can wrap the word “closed” in a span if it needs its own style or a JavaScript target. A `class` gives CSS or JavaScript a way to target either container.

## [Ordered and unordered lists](https://master.dev/courses/web-development-v3/common-html-tags/?t=335)

`<ol>` is useful when rearranging items changes their meaning, as with the steps to reproduce a ticket. `<ul>` fits a group of related tickets where sequence carries no meaning. Both contain `<li>` elements. Browsers typically number ordered lists and show bullets for unordered lists.

```html
<div class="ticket-group">
  <ul>
    <li>
      <a href="details.php?id=2">Password reset</a>
      <span class="status">(closed)</span>
    </li>
  </ul>
</div>
```

Here the browser treats “Password reset” as a link and the status as adjacent text within the same list item.

## [Images and alternative text](https://master.dev/courses/web-development-v3/common-html-tags/?t=542)

`<img>` embeds an image in the content. The browser uses `src` to locate the file. The `alt` attribute supplies a text alternative that screen readers can read and that can stand in for the image if it fails to load. An informative image needs a description of what matters in context. A purely decorative image can have `alt=""`.

```html
<img src="reset-error.png" alt="Password reset form showing an expired link error">
```

An `img` is a void element, so it has no closing tag. A slash before the final `>` is optional in HTML.

## Navigation and actions in one example

I can use the following pattern for a support dashboard. The anchor has a destination, so the browser knows where to navigate. The button represents an action in the current page. It supplies native keyboard interaction and can later be connected to JavaScript. The outer div groups the related elements and the span identifies the small status text within a line.

```html
<div class="ticket-card">
  <a href="details.html">Password reset</a>
  <span class="status">(Open)</span>
  <button type="button">Close ticket</button>
</div>
```

The visual result is a link, status label, and button. In my blog, a link to About Me follows the same navigation model. A button would fit a future interactive feature, such as showing or hiding a filter.

## Choosing list and image markup

An ordered list would fit the steps of a password-reset procedure because the sequence matters. An unordered list works for categories of tickets or a collection of links. The list markup communicates the relationship between the items even when CSS later changes the appearance of the markers. For an image, the content role guides the choice: meaningful photos belong in img elements with useful alt text, and purely visual decorations can be represented with a CSS background. The alt text describes the relevant content rather than the file name.

**Practice.** Select the status text for styling without changing the link or the button. The status span provides the target.

## Lesson quiz review

| Topic | What to remember |
| --- | --- |
| Anchor | `href` specifies the destination. The anchor contents are what the user activates. |
| `div` | Groups elements in a generic container that displays as a block by default. |
| `span` | Marks part of a line of text for styling or targeting. |
| Ordered list | `ol` is appropriate when the item sequence matters. Both list types use `li`. |
| Image | `src` names the source and `alt` gives a text alternative for accessibility. |

[Course reference: Types of Tags](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/types-of-tags) · [W3C: Images Tutorial](https://www.w3.org/WAI/tutorials/images/)
