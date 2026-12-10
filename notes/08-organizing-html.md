# 08 Organizing HTML

Course time 01:23:18–01:40:26

## [Grouping related content](https://master.dev/courses/web-development-v3/organizing-html/?t=126)

My starting point when structuring HTML is identifying which pieces belong together. In a social feed, the author, timestamp, profile picture, and message belong to one post. In a support app, the subject and status belong to one ticket. Those pieces can be nested in a container, and related containers can be grouped together.

| Element | Purpose |
| --- | --- |
| `<div>` | A generic group, such as a wrapper that keeps status and action controls together for layout. |
| `<article>` | A self-contained item, such as a post or a ticket summary that still makes sense on its own. |
| `<section>` | A thematic group, usually introduced by a heading, such as “Open tickets.” |
| `<nav>` | A block of major navigation links. The browser exposes it as a navigation landmark to assistive technology. |

These elements normally appear as blocks. Their HTML roles communicate the structure. CSS controls how the groups look and where they sit.

## [Meaningful class names for repeated elements](https://master.dev/courses/web-development-v3/organizing-html/?t=318)

Names such as `ticket-list`, `ticket-card`, and `ticket-status` explain the purpose of each element when I read the source later. Every ticket card can share the same class, allowing one CSS rule to style all of them. JavaScript can also use those names to find elements.

My naming convention is descriptive lowercase names with hyphens between words. `class="ticket-card"` gives the element one class, and `class="ticket urgent"` gives it two. In standards mode, CSS class selectors are case-sensitive, so `.ticket-card` matches `class="ticket-card"` and `.Ticket-Card` matches a different spelling. [MDN — CSS selectors and combinators](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors/Selectors_and_combinators)

## [Navigation and content structure](https://master.dev/courses/web-development-v3/organizing-html/?t=560)

A `<ul>` groups navigation links whose order carries no special meaning. Each `<li>` contains an `<a>` with a destination. The content below uses a section for open tickets and an article for an individual summary.

```html
<nav>
  <ul>
    <li><a href="/support/">Support home</a></li>
    <li><a href="/support/tickets/">Tickets</a></li>
  </ul>
</nav>

<section class="ticket-list">
  <h2>Open tickets</h2>
  <article class="ticket-card">
    <h3>Password reset</h3>
    <p class="ticket-status">Waiting for support</p>
  </article>
</section>
```

## [URL resolution from the root or current directory](https://master.dev/courses/web-development-v3/organizing-html/?t=638)

Example base URL: `https://example.com/support/tickets/details.html`.

| `href` | Resolved URL | Where the path starts |
| --- | --- | --- |
| `/help.html` | `https://example.com/help.html` | The site root |
| `help.html` | `https://example.com/support/tickets/help.html` | The current URL directory |
| `../help.html` | `https://example.com/support/help.html` | The parent URL directory |

A single leading slash keeps the scheme and host of the base URL and starts the path at the root. Whether a working link needs `.html` depends on the URL the server serves. [MDN — Resolving relative references to a URL](https://developer.mozilla.org/en-US/docs/Web/API/URL_API/Resolving_relative_references)

## Lesson quiz review

| Topic | What to remember |
| --- | --- |
| Generic grouping | `div` holds related elements together. |
| Standalone content and thematic groups | `article` for a self-contained item, `section` for a topic group. |
| Navigation | `nav` for a major group of links. |
| Class names | Descriptive, lowercase, hyphenated names document the source and give CSS a reusable target. |
| Leading slash | The path is resolved from the site root. |

[Course reference — Organizing HTML](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/organizing-html)
