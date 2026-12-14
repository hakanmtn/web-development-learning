# 22 Newspaper Layout

Course time 03:55:36–04:02:20 · [Watch lesson](https://master.dev/courses/web-development-v3/newspaper-layout/)

## Planning the front page

I first built The News Times from the reference screenshot. My first version placed the masthead above `.newspaper`. In my second pass, I followed Brian’s walkthrough and made the masthead, navigation list, and five articles direct children of one `.page` grid.

- The masthead spans all three columns.
- The next row also spans all three columns.
- Three stories fill the first news row. The last story spans the middle and right columns on the bottom row.

## Using a shared class and a placement class

In `class="story story-5"`, `.story` supplies the common padding and borders, and `.story-5` names this article’s grid area. Each article uses `<h2 class="article-title">` below the page’s `<h1>`. I can adjust the shared heading style in one place.

```html
<article class="story story-5">
  <h2 class="article-title">Scientist Invents New Miracle Drink: Coffee</h2>
  <p>...</p>
</article>
```

## Using Flexbox inside the navigation area

The `.nav-links` list is a grid item and also a flex container. Grid places the entire list in the `nav` area. `display: flex` makes its five `li` children line up, and `justify-content: space-around` distributes the free space around them. In my first version I gave each link `flex: 1` for equal-width slots. Here the space is distributed around items whose widths depend on the label.

`list-style: none` removes list bullets. The links use `href="#"` as placeholders. `.section-link:hover` underlines the link under the pointer.

## Reading and testing the named grid areas

Each quoted line describes one grid row. The three repeated `header` cells form one wide area, as do the three `nav` cells. The two adjacent `story-5` cells make the last article one box across two columns. The video-based version uses automatic column sizing. My first version explicitly set `3fr 4fr 3fr` to make the middle column wider.

```css
.page {
  display: grid;
  grid-template-areas:
    "header header header"
    "nav nav nav"
    "story-1 story-2 story-3"
    "story-4 story-5 story-5";
}

.story-5 { grid-area: story-5; }
```

## Drawing dividers and checking file paths

My first version used a dark grid background and a 1px gap. In this version the lines are borders. `.story` draws the left and bottom edges and `.story-3` and `.story-5` close the right edge of their rows. Navigation has its own border. For the image, the HTML path must match the name and extension in `pictures/`. The version on my Mac points to `luna.png`, while the image attached for review is a WebP.

## Browser practice

I can toggle `grid-template-columns: 3fr 4fr 3fr` in DevTools to compare the widths. Then I can turn off `display: flex` on `.nav-links`. The entire list should keep its grid area, and the links will stack as list items. Opening `index.html` from the actual project folder also checks both relative paths.

## Quiz review

- **Why does the coffee story span two columns?** `story-5` appears in two adjacent cells and the article is assigned to that area.
- **What is the difference between `.story` and `.story-5`?** `.story` styles all stories and `.story-5` gives one story its placement.
- **What lays out the links inside the grid area?** Flexbox on `.nav-links` lays out its `li` children.
- **How is the horizontal navigation list styled?** On `.nav-links`, `display: flex` places the `li` elements in a row, `justify-content: space-around` distributes the horizontal free space, and `align-items: center` centers them vertically. `margin: 0` removes the list’s default margin, and `padding: 30px` adds inner space.
- **How do I remove list bullets?** Set `list-style: none` on `.nav-links`.
- **What centers the headline text?** `text-align: center` horizontally centers the text inside `.article-title`.
- **How do I remove a link’s underline?** `.section-link { text-decoration: none; }` removes the underline on the text. `border-bottom: none` removes the bottom border of a box. The lesson uses `text-decoration: underline` on hover to bring the text underline back.
- **Which layout method lets a story span grid cells?** CSS Grid. Use `grid-template-areas` for the map above and `grid-area` on each item. The repeated names set the spans. To explicitly give all three columns equal width, use `grid-template-columns: repeat(3, minmax(0, 1fr))`.

## References

- [Course example](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/putting-it-together)
- [My first newspaper layout](https://github.com/hakanmtn/web-development-learning/tree/8fc5532/the-news-times)
