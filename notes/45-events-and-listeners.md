# 45 Events and Listeners

Course time 07:48:49–08:01:34 · [Watch lesson](https://master.dev/courses/web-development-v3/events-and-listeners/)

The browser fires events for actions such as clicking a button or releasing a key. I register a listener when the page loads. When the event occurs, the browser calls the callback and passes it an event object.

## Listen for a click

`addEventListener()` takes the event type and a callback. I pass the `showMessage` function itself. A click updates the message on the page.

```html
<button id="greet" type="button">Say hello</button>
<p id="message" role="status"></p>
<script>
  const greet = document.querySelector("#greet");
  const message = document.querySelector("#message");

  function showMessage() {
    message.textContent = "Hello!";
  }

  greet.addEventListener("click", showMessage);
</script>
```

I can register two distinct callbacks for the same event type on the same element. For example, one click can update a message and increment a counter.

## Key events and live text

`keydown` fires on press and `keyup` on release. The text field may still have its previous value during `keydown`. The lesson’s preview uses `keyup`. This version listens for `input` so it updates when the user types, deletes, or pastes.

```html
<label for="draft">Write a note</label>
<input id="draft" type="text">
<p id="preview"></p>
<script>
  const draft = document.querySelector("#draft");
  const preview = document.querySelector("#preview");

  draft.addEventListener("input", () => {
    preview.textContent = draft.value;
  });
</script>
```

`innerHTML` parses its input as markup. Using it with untrusted data can introduce cross-site scripting (XSS). I use `textContent` to display plain text.

## React to a committed change

For a text field whose value has changed, `change` fires when the user leaves the field, such as by pressing Tab or clicking elsewhere. Try typing `pink` and pressing Tab to see the swatch update. An invalid color value leaves the current color in place.

```html
<label for="color">CSS color name</label>
<input id="color" type="text">
<p id="color-box" style="background-color: limegreen">Color sample</p>
<script>
  const colorInput = document.querySelector("#color");
  const box = document.querySelector("#color-box");

  colorInput.addEventListener("change", () => {
    box.style.backgroundColor = colorInput.value;
  });
</script>
```

## Bubbling and event delegation

A `click` bubbles from its target up through its ancestors. Event delegation uses that propagation to handle several buttons with one listener on their container. `event.target` is the click’s target. `event.currentTarget` is the container whose listener is running.

```html
<div id="choices">
  <button type="button"><span>1</span></button>
  <button type="button">2</button>
</div>
<p id="choice-status" role="status"></p>
<script>
  const choices = document.querySelector("#choices");
  const choiceStatus = document.querySelector("#choice-status");

  choices.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button && event.currentTarget.contains(button)) {
      choiceStatus.textContent = `Selected ${button.textContent}`;
    }
  });
</script>
```

`closest("button")` finds the button when the click lands on its inner `span`. Clicking the empty container leaves the output unchanged. Buttons added later can use the same listener.

## Quiz review

- **What is an event listener and how do I register it?** It is a function called when an event occurs. Register it with `addEventListener("click", callback)`.
- **When do `keydown` and `keyup` fire?** `keydown` fires on press and `keyup` on release.
- **Which event fires when edited text is committed by leaving the field?** `change`. Use `input` for live previews while the user edits.
- **What is event bubbling?** A bubbling event travels from its target up through its ancestors.
- **What does `event.target` identify?** The event’s target. `event.currentTarget` is the object whose listener is running.
- **What security risk can `innerHTML` introduce?** Parsing untrusted input as HTML can lead to XSS.
- **What happens with two distinct `click` listeners on one element?** Under normal event flow, the click calls both.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/events-and-listeners/)
- [Events and Listeners](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/putting-it-all-together/events-and-listeners)
- [MDN input](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event)
- [MDN change](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event)
- [MDN currentTarget](https://developer.mozilla.org/en-US/docs/Web/API/Event/currentTarget)
- [MDN innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)
