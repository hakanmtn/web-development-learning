# 11 HTML Project Runthrough

Course time 02:01:26–02:04:03

## [Read the finished homepage](https://master.dev/courses/web-development-v3/html-project-runthrough/?t=13)

Open the course example and choose **View Page Source** to see how its markup is nested. Brian's homepage has an `h1` for the blog name, a link to the About page, and separate `section` elements for the introduction and posts. Each section has an `h2`. Inside the posts section, each `article` has the same structure, including an `h3` for the title, an author, a date, an image, and text. The course example uses `h4` for the author and date. A paragraph and a `time` element also work when those details serve as a byline.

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

This excerpt shows one post. Repeat the `article` structure for each post in the project.

## [Review the About page](https://master.dev/courses/web-development-v3/html-project-runthrough/?t=80)

Brian's About page identifies the blog, links back to the homepage, and uses paragraphs and a list for the author introduction and facts. For two files in the same folder, the return link can use `href="index.html"`.

## [Why nesting matters for CSS](https://master.dev/courses/web-development-v3/html-project-runthrough/?t=126)

The browser builds a tree from nested elements. Each `article` contains the heading and text for one post, and the posts `section` contains the collection. A class such as `blog-post` gives CSS a reusable target. One `.blog-post` rule can later apply the same spacing or border to every post.

## Lesson quiz review

- **Nesting:** Place related elements inside a meaningful parent to express the content hierarchy. For example, the posts section contains articles, and each article contains the content for one post. This structure gives CSS a basis for styling and layout.
- **Homepage and post structure:** Use `section` for thematic groups such as the introduction and posts, and `article` for each post. Headings express the hierarchy (`h1` for the page title, `h2` for a section, and `h3` for a post in this example), helping screen-reader users navigate. The course example includes `h4` for the author and date, `img` for the image, and `p` for the text.
- **Classes:** A CSS selector such as `.blog-post` targets every element with that class, so a single rule can style all posts consistently.

[Course example — Brian's Blog](https://btholt.github.io/complete-intro-to-web-dev-v3/project-files/blog/index.html) · [Project requirements](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/html-project)
