# 24 CSS Project Solution: HTML

Course time 04:12:03–04:17:07 · [Watch lesson](https://master.dev/courses/web-development-v3/css-project-solution-html/)

Brian walks through the HTML for his Coffee Masters solution. Both versions have the same checkout sections. The differences are in the elements we chose and the way we grouped them.

## The brand bar and page container

The lesson puts the logo and brand text inside `<h1 class="brand">`, within `.main-nav`. In my version the logo and `<h1>` are siblings inside `<header>`. Both keep the brand bar outside the content wrapper so the bar can reach the edges while the content has padding.

## Sharing card styles

Brian gives the Items, Name and Payment cards a shared `.box` class. My `.card` serves the same purpose. In `class="order box"`, `order` identifies the section and `box` lets it share styles such as background, corner radius and shadow.

## Nesting item options under each product

The outer `<ul>` holds the products. An options `<ul>` sits inside its product’s `<li class="item">`. My version also lists the products and uses `<div>` elements inside `.include` for options. Names such as `item-quantity`, `item-title` and `item-price` share the `item-` prefix, which makes the relationship easy to spot.

## Grouping the payment column and fields

Brian puts `.name-box` and `.cc-box` inside one `.payment` section. I made Name and Payment separate Grid items inside `<main>`. The lesson’s `.input-group` and my `.name-group` both wrap one `<label>` and one `<input>`. Matching the label’s `for` to the input’s `id` connects the two.

## Totals and the order button

The lesson uses a two-column `<table>` for the labels and amounts. The `.final-totals` class lets the stylesheet emphasize the last row. My `.summary-row` elements align the same data with Flexbox. The lesson gives the Place order button `type="button"`, so it has no default form submission.

### At a glance

| Area | Lesson solution | My checkout |
| --- | --- | --- |
| Brand and content | `nav.main-nav` followed by `div.page` | `header.header` followed by `main.main` |
| Shared card styles | `.box` | `.card` |
| Product options | Nested `ul.item-options-list` | `div.include` with a `div` per option |
| Name and payment | Two cards inside one `.payment` section | Separate Grid items |
| Totals | `table.totals-table` | Flexbox `.summary-row` elements |

## Quiz review

- **Which element contains the brand and logo in the lesson?** `<nav class="main-nav">`. Its `<h1 class="brand">` contains both the logo and the Coffee Masters text.
- **What does the shared `.box` class do?** It lets the item, name and payment cards share CSS for their background, rounded corners, margins and shadows.
- **How are products and their options related in the list?** Each product is an `<li>` in the outer `<ul>`. Its options go in a second `<ul>` inside that product’s `<li>`.
- **How were each input and label grouped?** Each `<label>` and `<input>` pair sits in its own `.input-group` wrapper so I can align and style it as a unit.
- **Why is the brand bar outside `.page`?** The bar can span the viewport while `.page` uses padding to inset the checkout content.
- **What naming convention do `item`, `item-quantity` and `item-title` demonstrate?** Start with a base name and add a descriptive word after a hyphen. The shared `item-` prefix makes the related classes easy to recognize.

## CSS follow-up

The shared HTML spells the CCV class `short-inpurt`. If the next lesson uses `.short-input` in CSS, the names need to match for the width rule to apply.

## Sources

- [Course HTML walkthrough](https://master.dev/courses/web-development-v3/css-project-solution-html/)
- [My Coffee Masters HTML](../coffee-masters/index.html)
