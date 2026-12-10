# 05 Input & Form Tags

Course time 00:48:40–00:53:45

The form control depends on what the user needs to enter or select. The browser uses that choice to provide the appropriate built-in interface and behavior.

## [Input types](https://master.dev/courses/web-development-v3/input-form-tags/?t=0)

| Control | Browser behavior and when to use it |
| --- | --- |
| `<input type="text">` | A single-line field for a ticket subject. This is the default when `type` is omitted. |
| `<input type="number">` | A numeric field for a quantity, such as the number of people affected. The browser checks that the value is a valid number. |
| `<input type="color">` | A color picker for settings such as a label color. |
| `<input type="file">` | A file picker for choosing an attachment. The upload happens separately when the form or application sends the file. |
| `<input type="datetime-local">` | A field for a date and time together, such as when a problem occurred. The value carries no time zone. |
| `<input type="radio">` | One selection at most in a group. Radio buttons in the same form share a `name` and have distinct `value` attributes. |
| `<input type="checkbox">` | An independent on/off choice. Several boxes can be checked together, such as when reporting issues with both login and notifications. |

## [Long text](https://master.dev/courses/web-development-v3/input-form-tags/?t=181)

A ticket description with multiple lines can use `<textarea></textarea>`. In a textarea, Enter inserts a line break. The `rows` attribute sets the initial visible height in lines. Browsers often provide a resize handle.

## [Single-choice menus](https://master.dev/courses/web-development-v3/input-form-tags/?t=222)

Radio buttons keep a short set of choices visible. A `<select>` is more compact when there are many choices. Each `<option>` holds one choice. The user sees the option text, and the browser submits its `value` under the select's `name`. A regular dropdown selects one option by default.

## [Grouping and submitting fields](https://master.dev/courses/web-development-v3/input-form-tags/?t=266)

A `<form>` groups related controls so the browser can collect and submit their values. A `<label>` gives a field a visible and accessible name. The label's `for` matches the field's `id`. A `placeholder` offers a hint while the field is empty and disappears when the user types. The label remains visible.

```html
<form action="create.php" method="post">
  <label for="subject">Subject</label>
  <input id="subject" name="subject" placeholder="e.g. Password reset">

  <label for="description">Description</label>
  <textarea id="description" name="description" rows="3"></textarea>

  <label for="priority">Priority</label>
  <select id="priority" name="priority">
    <option value="normal">Normal</option>
    <option value="high">High</option>
  </select>

  <button type="submit">Create ticket</button>
</form>
```

If the user picks “High,” the browser sends `priority=high` with the other named fields in a POST request to the example handler, `create.php`. The hint “e.g. Password reset” is only displayed on screen and isn't submitted as the subject.

## Native input controls and grouping

A form control already gives the browser information about the expected data. For a number field, min and max can constrain the accepted numeric range; the browser may show different input interfaces depending on the device. Radio buttons with the same name belong to a single choice group. Checkboxes can represent separate yes/no decisions. Labels are useful because clicking the associated label also activates the relevant control.

```html
<form action="create.php" method="post">
  <label for="users">Affected users</label>
  <input id="users" name="users" type="number" min="1" required>
  <label><input type="radio" name="priority" value="low"> Low</label>
  <label><input type="radio" name="priority" value="high"> High</label>
  <button type="submit">Submit</button>
</form>
```

The form sends the value of users and the selected priority to the handler when it is submitted. The id connects a label to the field; name is the key used in form data. The example needs a create.php handler for a real submission.

## Placeholder, validation and server handling

A placeholder is a hint while the field is empty. It disappears once text is entered, so a visible label should still give the field its name. Browser validation such as required can help catch missing values early. A real backend also has to validate the received data, because a client request can be constructed directly. The course introduces the HTML interface here; the form behavior is a connection to later server-side work.

**Practice.** Leave the required input empty and submit, then enter a valid number and select a priority. Compare the browser's validation and the values sent.

## Lesson quiz review

| Question | Answer |
| --- | --- |
| What does `<input>` default to? | A single-line text field. |
| Which input accepts a numeric value? | `<input type="number">`. |
| What displays an example in an empty field? | The `placeholder` attribute. |
| Which element accepts multiple lines? | `<textarea>`. |
| Which controls let users choose a single option? | A radio group or a regular `<select>`. |
| What allows several independent selections? | Checkboxes. |

[Course reference — Types of Tags](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/types-of-tags)
