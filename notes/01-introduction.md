# 01 Introduction

Introductory lesson covering Brian Holt's course materials, lesson sequence, and workshop setup. [Course lesson](https://master.dev/courses/web-development-v3/introduction/)

[Brian Holt’s course website](https://btholt.github.io/complete-intro-to-web-dev-v3?utm_source=bitly) contains the written lessons and examples used in the workshop.

## Course sequence

The course begins with HTML for page structure, adds CSS for presentation, then uses JavaScript for behavior. Later sections connect these skills through DOM events, API requests, and projects.

## Starting point and tools

The course starts with basic computer and browser skills. Previous coding experience can help. My setup for following the lessons is VS Code and a browser, with the written course material as a reference.

## Practice

Brian compares learning to code with learning a language. Repeated practice matters: writing an idea in code, observing the result, and gradually combining the concepts in projects.

## How the three layers fit together

My mental model is a very small support-ticket page. HTML gives the ticket title and status a place in the document. CSS can distinguish the status visually. JavaScript can later add behavior such as changing the status after a button press. The browser can display the HTML file on its own, which makes it useful to build and inspect the structure first. If a page needs information from a server, that adds another part to the workflow; the browser still receives content it can render.

```html
<h1>Support Tickets</h1>
<p>Password reset — Open</p>
<button type="button">Close ticket</button>
```

This fragment already displays a heading, text, and a button. Closing the ticket would require additional code to perform the action. Styling can be added independently in the CSS section.

## My practice routine

I want to understand the effect of individual changes. My routine is to write a small example, predict the result, refresh the browser, and compare. If it behaves differently, I can inspect the element and review the corresponding lesson. The course's written examples are also a reference when I need to revisit an unfamiliar tag or rule. Small commits in my learning repository make it easier to see the progression from HTML to CSS and JavaScript.

**Practice.** What would happen if I open the fragment in the browser with no CSS or JavaScript? The browser renders the content with its default appearance, and the button is available for interaction but has no ticket-closing behavior.
