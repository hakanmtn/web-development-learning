# 11 HTML Project Runthrough

Course time 02:01:26–02:04:03

## [Structure of the finished homepage](https://master.dev/courses/web-development-v3/html-project-runthrough/?t=13)

**View Page Source** shows the nested markup in Brian's example. Brian's homepage has an `h1` for the blog name, a link to the About page, and separate `section` elements for the introduction and posts. Each section has an `h2`. Inside the posts section, each `article` has the same structure, including an `h3` for the title, an author, a date, an image, and text. The course example uses `h4` for the author and date. A paragraph and a `time` element also work when those details serve as a byline.

The post in lesson 10 used `h2` because it sat directly beneath the blog heading. Here the posts section already has an `h2`, so its post titles use `h3`.

```html
<h1>Support team blog</h1>
<a href="about.html">About this blog</a>

<section>
  <h2>Introduction</h2>
  <p>We share changes to the way we handle support tickets.</p>
</section>
<section>
  <h2>Blog posts</h2>
  <article class="blog-post">
    <h3>Clearer ticket statuses</h3>
    <p>Support team · <time datetime="2026-12-05">5 December 2026</time></p>
    <p>We added a label to show which tickets are waiting for a reply.</p>
  </article>
</section>
```

This excerpt shows one post. Each post in my project follows the same `article` structure.

## [About page structure](https://master.dev/courses/web-development-v3/html-project-runthrough/?t=80)

Brian's About page identifies the blog, links back to the homepage, and uses paragraphs and a list for the author introduction and facts. For two files in the same folder, the return link can use `href="index.html"`.

## [Why nesting matters for CSS](https://master.dev/courses/web-development-v3/html-project-runthrough/?t=126)

The browser builds a tree from nested elements. Each `article` contains the heading and text for one post, and the posts `section` contains the collection. A class such as `blog-post` gives CSS a reusable target. One `.blog-post` rule can later apply the same spacing or border to every post.

## Why I group a post in an article

Brian's runthrough shows a consistent structure across the posts. Grouping all parts of the post in an article means the whole unit can later share a border or background. Each title, date and image has its own role within that unit. On my homepage, the outer section groups the posts and the repeated class provides a target for CSS. I can see why the heading level depends on the position of the post in the outline.

```html
<section class="blog-posts">
  <h2>Blog Posts</h2>
  <article class="blog-post">
    <h3 class="post-title">Learning HTML</h3>
    <p class="author">Hakan Metin</p>
    <time datetime="2026-12-06">December 6</time>
    <p>The content of the post.</p>
  </article>
</section>
```

```css
.blog-post {
  border-bottom: 1px solid #cbd5e1;
  padding: 16px;
}
.post-title { color: #0f766e; }
```

The CSS example previews the next section of the course. The article rule gives the whole post a border and interior spacing. The title rule changes the title's color. Every article with the same class will receive the same treatment.

## Comparing the author's solution with mine

I worked on my own blog independently before moving on to CSS. Brian's organization gives me another way to check my heading hierarchy, repeated structures and return link. The project allows different valid implementations. The useful question for me is whether the content remains understandable and whether the structure will support future CSS rules without requiring each post to have its own custom selectors.

**Practice.** If a future post uses a different class spelling, the shared CSS rule may no longer match. Consistent structure and class names are important.

## Lesson quiz review

- **Nesting:** Related elements belong inside a meaningful parent that expresses the content hierarchy. For example, the posts section contains articles, and each article contains the content for one post. This structure gives CSS a basis for styling and layout.
- **Homepage and post structure:** `section` groups related content such as the introduction and posts, and `article` represents each post. Headings express the hierarchy (`h1` for the page title, `h2` for a section, and `h3` for a post in this example), helping screen-reader users navigate. The course example includes `h4` for the author and date, `img` for the image, and `p` for the text.
- **Classes:** A CSS selector such as `.blog-post` targets every element with that class, so a single rule can style all posts consistently.

[Course example — Brian's Blog](https://btholt.github.io/complete-intro-to-web-dev-v3/project-files/blog/index.html) · [Project requirements](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/html-project)
