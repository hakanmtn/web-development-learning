# 19 Flexbox

Course time 03:25:00–03:36:58 · [Watch lesson](https://master.dev/courses/web-development-v3/flexbox/)

## Setting up the container

I can use Flexbox to arrange a row of links, a group of buttons, or the post cards from lesson 18. The box model still controls each card’s padding and border. Flexbox places the cards inside their shared container.

I put `display: flex` on `.posts`. Its two direct children become flex items. The headings and any text inside those articles still follow the articles’ own layout. `gap` leaves space between the cards.

**HTML**

```html
<section class="posts">
  <article class="post featured">
    <h2>Learning Flexbox</h2>
  </article>
  <article class="post">
    <h2>CSS notes</h2>
  </article>
</section>
```

**CSS**

```css
.posts {
  display: flex;
  gap: 1rem;
}
.post {
  padding: 1rem;
  border: 1px solid #94a3b8;
}
```

## Choosing the main axis

`flex-direction` sets the main axis. In normal horizontal, left-to-right text, the default `row` runs left to right. `column` runs from top to bottom. The cross axis is perpendicular to the main axis.

`row-reverse` and `column-reverse` flip the visual direction. The HTML source and normal tab order stay in their original sequence, so I keep meaningful reading order in HTML.

## Placing items on the main axis

`justify-content` distributes the space left on the main axis. In a row, `flex-end` moves the group toward the right in a left-to-right layout while keeping its order. In a column it moves the group toward the bottom if the container has spare height.

| Value | What I see |
| --- | --- |
| `flex-start` / `flex-end` | Group at the start / end |
| `center` | Group centered on the axis |
| `space-between` | Equal extra gaps between items |
| `space-around` | Half as much distributed space at each edge as between items |
| `space-evenly` | Equal distributed space at the edges and between items |

These describe the space distributed by `justify-content`. Existing padding, margins and `gap` can affect the visible spacing.

## Aligning across the row or column

`align-items` handles the cross axis. For my row of cards, `flex-start` aligns their top edges and `center` centers them vertically. `flex-end` aligns their bottom edges. `stretch` lets items with an automatic cross size fill their flex line, within their size limits. A `column` turns those examples sideways, so stretching usually affects the width.

| Value | What I see |
| --- | --- |
| `row` | justify-content → horizontal · align-items → vertical |
| `column` | justify-content → vertical · align-items → horizontal |

## Sharing spare space with flex-grow

I add `flex-grow` to the items. If the featured card has `flex-grow: 2` and the other has `1`, the featured card receives twice the share of the extra space when neither is constrained. The starting sizes still count. A grow factor of `5` means five shares of the surplus for every one share, so it only implies a 5:1 final size under suitable starting sizes and constraints.

**CSS**

```css
.post { flex-grow: 1; }
.post.featured { flex-grow: 2; }
```

## What happens when the container gets narrow

The default is `flex-wrap: nowrap`. The cards stay on one flex line and can shrink with the default `flex-shrink: 1`. An item’s starting size and minimum size affect how far it shrinks. Long content or explicit minimum widths can still cause overflow.

I can enable `flex-wrap: wrap` on `.posts` to let a card that does not fit move to the next line. I can set `flex-basis: 12rem` on `.post` to give each card a clear starting size for this test.

**CSS**

```css
.posts { flex-wrap: wrap; }
.post { flex-basis: 12rem; }
```

**Practice**

First, switch `.posts` between `row` and `column` and predict which way `justify-content: flex-end` moves the cards. Give a column extra height to see the effect. Then restore `row`, narrow the browser, and compare `nowrap` with `wrap`. During the alignment test, turn off both grow declarations so there is spare space to distribute.

## Lesson quiz review

- **How do I make a flex container?** Put `display: flex` on the parent. Its direct children become flex items.
- **Which property controls direction?** `flex-direction`. It accepts `row`, `row-reverse`, `column` and `column-reverse`.
- **How can I distribute space on the main axis?** Use `justify-content`. `space-between` puts equal extra space between items and adds none at the line edges. Other values include `flex-start`, `flex-end`, `center`, `space-around` and `space-evenly`.
- **What does stretch do?** `align-items: stretch` fills the flex line on the cross axis when the item’s cross size is automatic and its limits allow it.
- **What happens when items run out of room by default?** They stay on one line and shrink as far as their sizes and constraints allow. Use `flex-wrap: wrap` to allow another line.
- **What does flex-grow control?** Each item’s share of the extra space along the main axis. Equal grow factors take equal shares of the surplus when sizing limits allow it.

[Course notes — Flex](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/flex) · [MDN — Basic concepts of flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts) · [MDN — Flex item ratios](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Controlling_flex_item_ratios)
