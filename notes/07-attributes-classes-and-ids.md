# 07 Attributes, Classes, & IDs

Course time 01:07:15–01:23:17

## [What attributes do](https://master.dev/courses/web-development-v3/attributes-classes-ids/?t=0)

An attribute belongs in the opening tag and supplies information about an element or configures its behavior. In `<input type="number">`, `type` is the attribute name (key) and `number` is its value. The browser uses that value to present a numeric input. Some attributes, such as the boolean attribute `required`, can be written with just their name.

The element determines what an attribute does. On an `<a>`, `href` supplies the link destination. Putting `href` on a `<div>` gives it no built-in link behavior. The browser can retain the attribute in the DOM while rendering the page normally.

## [Classes for reusable styling](https://master.dev/courses/web-development-v3/attributes-classes-ids/?t=318)

A class gives one or more elements a shared label that CSS or JavaScript can match. Use names that describe what the element represents, such as `ticket` or `urgent`. To put an element in both groups, write one `class` attribute with the names separated by spaces.

```html
<a href="#ticket-42">Jump to ticket 42</a>
<p id="ticket-42" class="ticket urgent">Password reset</p>
<p id="ticket-43" class="ticket">Update email address</p>
```

The CSS selector `.ticket` matches both paragraphs. `.urgent` matches the first one and can apply an additional style.

## [IDs for a specific target](https://master.dev/courses/web-development-v3/attributes-classes-ids/?t=570)

Each `id` value must be unique within the document. In the example, `href="#ticket-42"` is a same-page link. The browser finds `id="ticket-42"` and scrolls to it. In CSS, the ID selector is `#ticket-42`. In JavaScript, the corresponding lookup is `document.getElementById("ticket-42")`.

## [Images as links](https://master.dev/courses/web-development-v3/attributes-classes-ids/?t=780)

Wrap an image in an anchor to make it a link. The browser uses the image's `src` to load it and the anchor's `href` to navigate when activated. Both can point to the same file if the link should open the full image. If the image is the only content of the link, its `alt` can describe the destination or action.

```html
<a href="reset-error.png">
  <img src="reset-error-thumb.png" alt="Open the full password reset screenshot">
</a>
```

## Lesson quiz review

| Question | Answer |
| --- | --- |
| What is an attribute? | Information or a setting in an opening tag, commonly written as a key-value pair. |
| What happens to an unrecognized attribute? | The browser applies no built-in behavior for it and continues rendering the page. |
| Why use classes? | They describe groups of elements and let CSS rules be reused. |
| How can one element have multiple classes? | Separate the names with spaces inside one `class` attribute. |
| What distinguishes an ID from a class? | An ID value is unique within the document. A class name can be shared. |

[Course reference — Attributes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/attributes)
