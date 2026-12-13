# 21 CSS Animations

Course time 03:48:31–03:55:35 · [Watch lesson](https://master.dev/courses/web-development-v3/css-animations/)

## Defining and applying a named animation

Grid can place a card in a column. When I want that card to change as it appears, I can use a CSS animation. I define what should change in `@keyframes`, then reference its name on the element with `animation`. The same keyframes can be shared by elements that have different durations or easing.

```html
<p class="note">New lesson added.</p>
```

```css
@keyframes note-in {
  from {
    opacity: 0.6;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.note {
  animation: note-in 350ms ease-out 1;
}

@media (prefers-reduced-motion: reduce) {
  .note { animation: none; }
}
```

On load, the note starts slightly lower and partly transparent. It rises 8 pixels and becomes fully opaque in 350 milliseconds. `transform` moves its rendered position while its slot in the layout stays in place. The normal style matches the final frame, so the note looks the same after the animation ends. The media query lets users who prefer less motion see the note immediately.

## Keyframe percentages and implicit endpoints

`from` means `0%` and `to` means `100%` of one iteration. If I leave out both `from` and `0%`, the browser uses the value the element would have without this animation. The same applies at the end if both `to` and `100%` are missing. That is why the course spinner can define only its final rotation.

An intermediate percentage controls when a value is reached. If a two-second rotation reaches `270deg` at `25%`, it reaches that angle at 0.5 seconds and has 1.5 seconds to finish the last 90 degrees. Even under `linear`, these two intervals have different speeds.

## Changing how motion progresses

Brian moves the same dancer with different easing values. I can make the same comparison with the note above. Keep the 350ms and both keyframes fixed, then replay it with each timing function. The time it takes to finish stays at 350ms and the note reaches the same spot.

| Timing function | What I see |
| --- | --- |
| `linear` | Progress evenly between keyframes. |
| `ease-in` | Start slowly and accelerate. |
| `ease-out` | Start faster and slow toward the end. |
| `ease-in-out` | Start slowly, speed up, and slow again at the end. |
| `cubic-bezier(...)` | Specify a custom curve for progress over time. |

## Duration, repeat count, and direction

In `animation: note-in 350ms ease-out 1`, `note-in` is the name, `350ms` is the time for one iteration, `ease-out` is the timing function, and `1` plays it once. These map to `animation-name`, `animation-duration`, `animation-timing-function`, and `animation-iteration-count`. For example, two 350ms runs take 700ms in total with no delay. `infinite` keeps repeating while the animation is applied.

`animation-direction: alternate` plays forward on the first iteration and backward on the second. For a `translateX(40px)` movement, that means going right and then returning smoothly when the iteration count is at least two.

## Animating more than movement

The course uses several percentages to move between colors. I can animate `background-color` for a badge, `opacity` for a fade, or `transform` for a slide or rotation. A single keyframe can set several properties, like the note's opacity and position. I can test one property at a time to see what each value is doing.

## Taking the example into a project

In a lesson card grid, I can apply the entrance animation to a small confirmation message. The message should carry the same meaning when motion is disabled. A subtle, one-time effect makes it easy to compare the animated and static versions.

## Browser practice

I can paste the HTML and CSS into a page and reload it after every change. First I change `350ms` to `1.5s` to slow down the whole run. Then I keep `1.5s` and switch between `linear` and `ease-out` to compare how the motion progresses. Finally I add `50% { transform: translateY(-4px); }` and look for the small overshoot before it settles.

## Quick review

- **What do keyframes define?** The values an animation should reach at selected points in one iteration.
- **Which properties control duration and repeat count?** `animation-duration` controls the length of one run, and `animation-iteration-count` controls how many runs play.
- **What can change inside a keyframe?** Animatable properties such as `transform`, `opacity`, and `background-color` can change together.
- **How do I write and apply a basic animation?** Define named stages with `@keyframes`, link the name to an element with `animation` or `animation-name`, and set the duration. Add easing and repeats as needed.
- **What does `cubic-bezier()` control?** How far the animation has progressed at a given moment between keyframes.
- **What happens when the initial keyframe is missing?** If neither `from` nor `0%` is specified, the animation starts with the underlying style value.

## Sources

- [Course lesson](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/animations)
- [MDN @keyframes](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@keyframes)
- [MDN animation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation)
