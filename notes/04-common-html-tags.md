# 04 Common HTML Tags

Course time 00:36:09–00:48:39

HTML elements describe what the browser is dealing with. A link gives it a destination, a button provides a control, and a list tells it how items are grouped. Use a generic container when you need to group content for styling or scripting.

## [Links and buttons](https://master.dev/courses/web-development-v3/common-html-tags/?t=52)

An anchor, `<a>`, becomes a hyperlink when it has an `href`. The browser displays the contents of the anchor and navigates to the destination when the user activates it. The destination can be a relative URL such as `details.php?id=2` or an absolute URL starting with `https://`.

A `<button>` is a control for an action, such as closing a ticket. The browser gives it native focus and keyboard activation. Use `type="button"` for a scripted action and connect it to behavior in JavaScript. For submitting a form, use `type="submit"`.

## [Grouping with div and span](https://master.dev/courses/web-development-v3/common-html-tags/?t=133)

A `<div>` is a generic container for grouping content. It displays as a block by default. In a support ticket card, a `div` can group the ticket link and its details so CSS can style them together.

A `<span>` is a generic container that stays in the flow of the surrounding text by default. Wrap the word “closed” in a span if that word needs its own style or JavaScript needs to select it. A `class` gives CSS or JavaScript a way to target either container.

## [Ordered and unordered lists](https://master.dev/courses/web-development-v3/common-html-tags/?t=335)

Use `<ol>` when rearranging the items changes the meaning, as with the steps to reproduce a ticket. Use `<ul>` when the sequence carries no meaning, as with a group of related tickets. Mark up each item with `<li>` in either list. Browsers typically number ordered lists and show bullets for unordered lists.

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

`<img>` embeds an image in the content. The browser uses `src` to locate the file. The `alt` attribute supplies a text alternative that screen readers can read and that can stand in for the image if it fails to load. For an informative image, describe what matters in context. For a purely decorative image, use `alt=""`.

```html
<img src="reset-error.png" alt="Password reset form showing an expired link error">
```

An `img` is a void element, so it has no closing tag. A slash before the final `>` is optional in HTML.

## Lesson quiz review

| Topic | What to remember |
| --- | --- |
| Anchor | `href` specifies the destination. The anchor contents are what the user activates. |
| `div` | Groups elements in a generic container that displays as a block by default. |
| `span` | Marks part of a line of text for styling or targeting. |
| Ordered list | Choose `ol` when the item sequence matters. Both list types use `li`. |
| Image | `src` names the source and `alt` gives a text alternative for accessibility. |

[Course reference: Types of Tags](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/types-of-tags) · [W3C: Images Tutorial](https://www.w3.org/WAI/tutorials/images/)
