# 18 CSS Box Model

Course time 03:09:19–03:24:59 · [Watch lesson](https://master.dev/courses/web-development-v3/css-box-model/)

## What display changes

I can use `display` to decide how an element sits alongside nearby content. A `div` starts as a block, so it normally begins on its own line. A `span` starts as inline and flows with the words around it.

| Value | What I see in the browser |
| --- | --- |
| `block` | Starts a new line. A narrower width still leaves the next block on a new line in normal flow. |
| `inline` | Flows with text. A regular inline span gets its width from its contents. |
| `inline-block` | Can stay in the same line and takes a width and height I set. |

I can use `inline-block` for a topic label on my blog. The label stays in the sentence if there is room, and `text-align: center` centers the word inside its box.

**HTML**

```html
<p>Filed under <span class="topic">CSS</span> in my blog.</p>
```

**CSS**

```css
.topic {
  display: inline-block;
  width: 5rem;
  padding: 4px 8px;
  background-color: #e2e8f0;
  text-align: center;
}
```

Changing the label to `block` puts it on its own line. Changing it to `inline` lets the surrounding words flow around the label as text. In that case the declared width stops applying, but the left and right padding still show.

## The four layers of a box

I can see the layers by adding a background and a border to a post. The title and paragraph occupy the content area. The padding gives them room inside the border. The margin sets the space outside it.

**HTML**

```html
<article class="post">
  <h2>Learning CSS layout</h2>
  <p>I can see each layer in the browser inspector.</p>
</article>
<article class="post">
  <h2>Trying Flexbox next</h2>
  <p>I want to arrange several posts in a row.</p>
</article>
```

**CSS**

```css
.post {
  background-color: #eff6ff;
  padding: 1rem;
  border: 1px solid #94a3b8;
  margin-bottom: 1rem;
}
```

| Layer | What I look for |
| --- | --- |
| Content | The area where the title and paragraph sit |
| Padding | Colored space between the content and the border |
| Border | The line around the post |
| Margin | Space outside the border, where the page background shows |

If the text looks cramped, I increase the padding. If the two posts look crowded together, I increase the bottom margin. The difference is easiest to see where the post’s background meets the page background.

## What width and height measure

The way I remember `box-sizing` is by asking where the measuring line starts and ends. With `content-box`, it goes from one edge of the **content** to the other. With `border-box`, it goes from one **outer border edge** to the other. Padding and borders are included in that second measurement. Margin stays outside both measurements.

Brian sets this rule at the start of his stylesheets so declared widths refer to the outside edge of each box.

```css
* {
  box-sizing: border-box;
}
```

In normal flow, an ordinary block with automatic width usually fills the available space. Its automatic height grows with its contents. A value like `height: 50%` can work when the containing block has a definite height. If the parent’s height depends on its contents, a child’s percentage height in normal flow usually behaves like `auto`.

## Moving the boxes and centering their labels

Brian uses two separate rules in the two-box demo. `float: left` shifts each box to the left so the pair can sit side by side when there is room. Each box also uses Flexbox to center its label. I can try the same two operations with Flexbox by putting the row rule on the wrapper and the centering rule on each box.

**HTML**

```html
<div class="box-row">
  <div class="box">Box 1</div>
  <div class="box">Box 2</div>
</div>
```

**CSS**

```css
.box-row {
  display: flex;
  gap: 1rem;
}

.box {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 5rem;
  padding: 0.75rem;
  border: 1px solid #94a3b8;
}
```

The wrapper arranges its two children in a row and leaves a gap. Each box centers its own label horizontally and vertically with the default flex direction. If I remove `display: flex` from the wrapper, the boxes stack again and their labels stay centered.

I can still use a float when I want text to wrap around an image. With several floats of different sizes, the next float moves lower when it runs out of horizontal space. That explains why the older layout in the lesson can be tricky to adjust.

**Practice.** In DevTools, toggle `padding` and `margin-bottom` on a post one at a time. Predict which colored area or gap will change. Then toggle `display: flex` on `.box-row` and on `.box` separately to see which rule affects the row and which affects its labels.

## Lesson quiz review

- **What is the default display value of a div?** `display: block`. In normal flow it starts on a new line. I set `display: flex` on a container when I want it to lay out its children with Flexbox.
- **How do inline and inline-block behave in a line of text?** Both can sit alongside text. A regular `inline` span takes its size from its contents. An `inline-block` can take a set `width` and `height`.
- **Which property gives text room inside a box? What does margin do?** `padding` adds space between content and the border. The element’s background normally covers that area. `margin` creates space outside the border where the background does not extend.
- **Which property controls what a declared width includes?** `box-sizing` sets the edges used for the measurement. `border-width` sets the thickness of the border itself.
- **What does box-sizing: border-box include?** A declared `width` or `height` includes the content, padding and border. The measurement runs between the outer border edges. Margin sits outside.
- **What does float do?** It shifts a box left or right so nearby text can wrap around it.
- **How can I put boxes side by side?** I can use `display: flex` on their shared parent or define columns with Grid. Older layouts often used `float: left`. Each card can still have its own rules for centering its contents.

[Course notes — Layout CSS](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/layout-css) · [MDN — The box model](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model) · [MDN — Height](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/height)
