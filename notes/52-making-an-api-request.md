# 52 Making an API Request

Course time 09:17:46–09:26:35 · [Watch lesson](https://master.dev/courses/web-development-v3/making-an-api-request/)

In lesson 51, we inspected the Dog API response in a browser. In this lesson, a button click sends a `fetch()` request to the same API and displays the returned photo.

## fetch() and promises

`fetch(url)` starts an HTTP `GET` request by default and immediately returns a `Promise`. A promise represents the eventual outcome of an operation. It can be pending, fulfilled with a value, or rejected with a reason. The browser can continue other work while waiting for the response.

The first promise fulfills with a `Response` object when the response headers arrive. `Response` provides the status code, headers, and methods for reading the body. Reading the body is a separate asynchronous step.

## Read the response body

Both methods read the body and return a promise. Choose the one that matches what you need from the response.

| Method | Fulfillment value | When to use it |
| --- | --- | --- |
| `response.text()` | Text (`string`) | Use for raw text. If it contains JSON, you can parse that text with `JSON.parse()`. |
| `response.json()` | JavaScript value | Use to read and parse a JSON body. The Dog API example produces an object. |

## Promise chains and errors

Return the `response.json()` promise from the first `.then()`. The chain waits for the body to be read and passes the parsed data to the next `.then()`.

If the server returns `404`, the `fetch()` promise still fulfills with a `Response`. `response.ok` is `true` for status codes from `200` to `299`. The example throws on unsuccessful HTTP status codes. The `.catch()` at the end handles those errors, network errors, and invalid JSON.

`finally()` enables the button again after either success or failure.

## Load a dog photo on click

Save the snippet as an HTML file and open it in a browser. Each click sends one request. When the data arrives, the page displays the image at the URL in `data.message`.

```html
<button id="load-dog" type="button">Load a dog photo</button>
<p id="status" role="status"></p>
<div id="photo"></div>
<script>
  const apiUrl = "https://dog.ceo/api/breeds/image/random";
  const button = document.querySelector("#load-dog");
  const statusMessage = document.querySelector("#status");
  const photo = document.querySelector("#photo");
  button.addEventListener("click", () => {
    button.disabled = true;
    statusMessage.textContent = "Loading…";
    return fetch(apiUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => {
        const image = document.createElement("img");
        image.alt = "Dog photo";
        image.src = data.message;
        photo.replaceChildren(image);
        statusMessage.textContent = "";
      })
      .catch((error) => {
        statusMessage.textContent = "Could not load a dog photo.";
        console.error(error);
      })
      .finally(() => {
        button.disabled = false;
      });
  });
</script>
```

## Quiz review

- **What is a promise and why use one?** It represents the eventual result or failure of an asynchronous operation, such as a network request.
- **What does `fetch(url)` do and return?** It starts an HTTP request and returns a promise that can fulfill with a `Response`.
- **Why are there two asynchronous steps?** `fetch()` first yields the `Response`. Reading the response body produces another promise.
- **How do `text()`, `json()`, and `JSON.parse()` differ?** `text()` reads the body as text. `json()` reads and parses the body. `JSON.parse()` converts JSON text you already have into a JavaScript value.
- **What happens when a `.then()` callback returns a promise?** The next `.then()` waits for that promise and receives its fulfilled value.
- **How do you handle failures in the chain?** Use `.catch()` for rejections. For HTTP statuses such as `404`, check `response.ok` and throw when the check fails.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/making-an-api-request/)
- [AJAX course notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/ajax)
- [MDN Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
