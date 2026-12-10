# 12 CSS Overview & Rules

Course time 02:04:04–02:20:11

## [Anatomy of a CSS rule](https://master.dev/courses/web-development-v3/css-overview-rules/?t=12)

CSS tells the browser how to present HTML. The basic unit in this lesson is a **style rule**: a selector followed by a declaration block in braces. In `h1 { color: red; }`, `h1` is the type selector and matches every `<h1>` on the page. `color` is the property, and `red` is its value. Together they form a declaration. A colon separates the property from its value. Semicolons separate declarations. The last semicolon before the closing brace is optional, and keeping it makes it easier to add another declaration.

## [Equivalent color formats](https://master.dev/courses/web-development-v3/css-overview-rules/?t=387)

| Format | Red |
| --- | --- |
| Named color | `red` |
| Hex | `#ff0000` |
| RGB (red, green, blue) | `rgb(255, 0, 0)` |
| HSL (hue, saturation, lightness) | `hsl(0, 100%, 50%)` |

`peru` is another named color. DevTools is a useful place to experiment with these values and see the result.

## [Multiple declarations in one rule](https://master.dev/courses/web-development-v3/css-overview-rules/?t=476)

```css
.blog-post {
  color: #23395d;
  font-size: 18px;
  font-weight: normal;
  border: 2px solid #879bb7;
}
```

This is an example using the class from my HTML blog. `font-size` sets the size and takes units such as `px`, `em`, or `rem` when expressed as a length. `font-weight` sets the weight. The `border` shorthand sets width, line style, and color in one declaration. `border-radius` rounds the corners.

[Font and text properties](https://master.dev/courses/web-development-v3/css-overview-rules/?t=845) control different aspects of typography. `font-family`, `font-size`, and `font-weight` control the chosen typeface, size, and weight. `text-decoration: underline` draws a line, and `text-transform: uppercase` changes the displayed casing. Language metadata such as `lang="tr"` helps the browser apply language-specific casing.

## [Inherited styles](https://master.dev/courses/web-development-v3/css-overview-rules/?t=909)

A post heading inside `<article class="blog-post">` can inherit the article's `color` when the heading has no color declaration of its own. The rule matches the article, and inheritance passes the color to the heading. The `border` property stays on the article.

## Reading a declaration and a shorthand

The selector defines the elements a rule can match. Inside the braces, each declaration specifies a property value. A shorthand can set several related properties at once. In the following blog example, border sets the width, style and color together. Font-size uses a CSS length such as pixels, while font-weight controls how heavy the characters appear. The background-color sets the area behind the text.

```css
.blog-post {
  background-color: #f1f5f9;
  color: #23395d;
  font-size: 18px;
  border: 2px solid #879bb7;
  border-radius: 8px;
}
.post-title { text-transform: uppercase; }
```

The blog article has a light background, a dark text color, a two-pixel solid border and rounded corners. The title is displayed in uppercase. The original text in the HTML remains the underlying text, while CSS changes the presentation. If the border style were dashed, I would see short dashes instead of a continuous line.

## Colors, inheritance and browser feedback

Red can be expressed using a color name, the hex value #ff0000, RGB or HSL. Hex represents the red, green and blue channels in hexadecimal. HSL describes hue, saturation and lightness. I can use DevTools to change individual values and see the result. When color is set on the article, its paragraphs can inherit that color if they have no declaration of their own. The border belongs to the article's box. A missing semicolon between declarations may cause the browser to discard invalid CSS; a closing brace can terminate the final declaration.

**Practice.** Change the color or border style in DevTools. Observe which parts of the article inherit the text color and which box gets the border.

## Lesson quiz review

- **Basic unit and parts:** The basic unit is a rule. In `h1 { color: red; }`, the selector is `h1`, the property is `color`, and the value is `red`.
- **Punctuation:** The semicolon separates one declaration from the next.
- **Color formats:** A name, hex value, RGB, or HSL can represent the same red.
- **Font and text:** `font-weight` controls letter weight. `text-decoration` can underline the text and `text-transform` can alter its displayed casing.

[Course notes — Rules](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/rules)
