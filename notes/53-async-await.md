# 53 Async Await

Course time 09:26:36–09:34:31 · [Watch lesson](https://master.dev/courses/web-development-v3/async-await/)

This lesson rewrites the Dog API example from lesson 52 using `async/await`. `fetch()` and `response.json()` still return promises. With `await`, we can assign each result to a variable and read the flow from top to bottom.

## Rewrite the Dog API request with async/await

First, `await fetch(apiUrl)` gives us a `Response`. After checking the status, `await response.json()` reads and parses the body. `catch` handles network failures, JSON parsing errors, and HTTP errors we explicitly throw. `finally` enables the button again.

Save the snippet as an HTML file and open it in a browser. The button loads a photo using the URL in the Dog API response's `message` field.

```html
<button id="load-dog" type="button">Load a dog photo</button>
<p id="status" role="status"></p>
<div id="photo"></div>
<script>
  const apiUrl = "https://dog.ceo/api/breeds/image/random";
  const button = document.querySelector("#load-dog");
  const statusMessage = document.querySelector("#status");
  const photo = document.querySelector("#photo");

  button.addEventListener("click", async () => {
    button.disabled = true;
    statusMessage.textContent = "Loading…";
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const image = document.createElement("img");
      image.alt = "Dog photo";
      image.src = data.message;
      photo.replaceChildren(image);
      statusMessage.textContent = "";
    } catch (error) {
      statusMessage.textContent = "Could not load a dog photo.";
      console.error(error);
    } finally {
      button.disabled = false;
    }
  });
</script>
```

## What does await pause?

`await` suspends the rest of the surrounding function. The browser can continue other work in the meantime. If the promise fulfills, `await` gives you its value. If it rejects, `await` throws the rejection reason.

To use `await` inside a function, declare the function `async`. JavaScript modules also support `await` at the top level.

## What an async function returns

Calling an `async` function always returns a promise. Here, `return "Ada"` fulfills the returned promise with `"Ada"`. Read the result with `await` or `.then()`. An uncaught error inside the function rejects its promise.

```js
async function getName() {
  return "Ada";
}

getName().then((name) => console.log(name)); // Ada
```

## Wait for independent operations with Promise.all()

If neither operation needs the other's result, start both and wait for them together with `await Promise.all(...)`. The result array follows input order. If any promise rejects, the combined promise rejects. Other operations that already started can keep running.

```js
function getNameAfter(name, delay) {
  return new Promise((resolve) => setTimeout(() => resolve(name), delay));
}

async function showNames() {
  const names = await Promise.all([
    getNameAfter("Ada", 40),
    getNameAfter("Milo", 10),
  ]);
  console.log(names); // ["Ada", "Milo"]
}

showNames();
```

## Quiz review

- **What does `await` do inside a function?** It pauses the rest of the function and gives you the promise's fulfillment value.
- **What keyword allows `await` inside a function?** `async`.
- **What does an `async` function return if it says `return "Ada"`?** A promise that fulfills with `"Ada"`.
- **How can you read the result without using `await`?** The result is passed to the `.then()` callback.
- **How can `async/await` make a `.then()` chain easier to follow?** It lets you write the steps in order and use each result in a variable.
- **When does `Promise.all()` produce a result?** It fulfills with results in input order when all fulfill, or rejects on the first rejection.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/async-await/)
- [async/await course notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/async-await)
- [MDN await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await)
