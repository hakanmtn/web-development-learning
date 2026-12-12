# 18 CSS Box Model

Course time 03:09:19–03:24:59

## [Positioning a box and aligning its contents](https://master.dev/courses/web-development-v3/css-box-model/?t=24)

The two divs in Brian’s demo start on separate lines. He uses float: left to move the boxes themselves to the left, where they can sit side by side if there is room. Each box also has display: flex, justify-content: center and align-items: center to center the text inside it. With the default flex direction, justify-content works horizontally and align-items vertically. If I want Flexbox to arrange the boxes themselves, I put display: flex on their shared parent.

## [Choosing block, inline or inline-block](https://master.dev/courses/web-development-v3/css-box-model/?t=199)

A block div starts on its own line in normal flow. Giving it a narrow width still leaves the next block on a new line. A regular inline span flows with the text, and setting width or height on it has no effect. If I want a blog tag to sit in the sentence and have its own width, I can use inline-block.

```html
Topic: <span class="topic">CSS</span>
```

```css
.topic {
  display: inline-block;
  width: 5rem;
  padding: 4px 8px;
  background-color: #e2e8f0;
  text-align: center;
}
```

The tag can sit on the same line as the sentence. If I switch it back to inline, the text determines its width. Horizontal padding still applies. Vertical padding can show visually without increasing the height of the text line.

## [The four layers of a box](https://master.dev/courses/web-development-v3/css-box-model/?t=402)

On my blog, the title and paragraph occupy the content area. Padding gives that content room inside the border. The border is the line around the box. Margin leaves space outside that line. The box’s background fills the padding area, and the surface behind it shows through the margin.

```css
.post {
  background-color: #eff6ff;
  padding: 1rem;
  border: 1px solid #94a3b8;
  margin-block-end: 1rem;
}
```

If the text feels cramped against the border, I adjust padding. If the next post sits too close, I adjust the bottom margin. Toggling each declaration in DevTools shows which space it controls.

## [Width and height](https://master.dev/courses/web-development-v3/css-box-model/?t=570)

A block with width: auto normally fills the available horizontal space. With height: auto, the box can grow as its contents grow. A percentage such as height: 50% works in normal flow when the containing block has a definite height. If that height depends on its contents, the percentage usually behaves as auto.

## [What box-sizing measures](https://master.dev/courses/web-development-v3/css-box-model/?t=646)

With content-box, width measures the content area. With border-box, width measures from one outer border edge to the other, including padding and borders. Margin stays outside both measurements. Brian sets border-box across the page so widths are easier to work with.

```css
* {
  box-sizing: border-box;
}
```

## [Floats and the move to Flexbox](https://master.dev/courses/web-development-v3/css-box-model/?t=737)

Float moves an element to the left or right and lets text wrap around it. If several floats compete for space and the next one will not fit alongside the previous ones, it moves lower until there is room. Different heights can make the resulting alignment harder to predict.

I can recognize floats in older layout code and still use one to wrap a paragraph around an image. For arranging my blog cards in a row, I can use Flexbox on their shared container.

**Practice**

Increase the padding of a blog post and observe the colored interior. Restore that value, then increase the bottom margin. Try inline, block and inline-block on the topic tag. Predict its position and width before checking in DevTools.

## Review questions

- **Which property creates room between text and its border?** Padding. Margin creates space outside the border.
- **Why does a span ignore my width?** Width does not apply to a regular inline span. Inline-block keeps it in the text flow and lets it take a width.
- **What does border-box include?** Content, padding and border. Margin stays outside.
- **Where do I control the row and the centered labels?** The shared container lays out the row. Each card’s own styles align its label.

[Layout CSS](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/layout-css) · [MDN Box model](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model) · [MDN height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/height)
