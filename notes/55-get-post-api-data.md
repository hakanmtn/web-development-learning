# 55 GET & POST API Data

Course time 09:44:56–09:54:42 · [Watch lesson](https://master.dev/courses/web-development-v3/get-post-api-data/)

Word Masters retrieves the daily word at startup. When the player submits a guess, the app asks the server whether the word is in the dictionary. This lesson shows how to build both requests.

## Retrieve the daily word with GET

Entering an HTTP URL in the browser's address bar sends a `GET` request. Calling `fetch(url)` also defaults to `GET`. `GET /word-of-the-day` retrieves the daily word and puzzle number without a request body.

`response.ok` checks whether the HTTP status indicates success. `response.json()` reads the response body. The game takes the secret word from `data.word`.

```js
async function getDailyWord() {
    const url = "https://words.dev-apis.com/word-of-the-day";
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return data.word;
}
```

## Test requests in Insomnia or Postman

The lesson uses Insomnia to try the requests before writing browser code. Postman can do the same job. Set the method and URL in the client. For the `POST` request, choose a JSON body and send an object such as `{"word":"stone"}`. Inspect the returned status code and response body.

## Method, header, and body in a POST request

| Fetch option | What it does here |
| --- | --- |
| `method` | `"POST"` selects the HTTP method the endpoint expects. |
| `headers` | The `Content-Type` value `application/json` identifies the format of the outgoing body. |
| `body` | `JSON.stringify({ word: guess })` serializes the JavaScript object to JSON text. |

The endpoint determines the body format. This one expects JSON. Fetch can also send body types such as `FormData` for tasks like file uploads.

## Validate a guess with fetch

`POST /validate-word` receives the guess and reports dictionary membership in `validWord`. Word Masters scores a guess when this value is `true`. If it is `false`, the player can edit the same row.

```js
async function validateGuess(guess) {
    const url = "https://words.dev-apis.com/validate-word";
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: guess }),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return data.validWord;
}
```

Expect `true` from `validateGuess("stone")` and `false` from `validateGuess("zzzzz")`. Both can come in successful HTTP responses. `response.ok` checks the HTTP status, and `validWord` reports the dictionary result.

## Wrong method or missing data

When a request fails, check the URL, HTTP method, and `word` field in the JSON body. The standard status for a method the resource does not support is `405`. The course API may show `403` or `Missing Authentication Token` for the wrong URL or method.

## Quiz review

- **What do GET and POST do in this game?** GET retrieves the daily word. POST submits the guess for validation.
- **Which method do address-bar navigation and `fetch(url)` use by default?** `GET`.
- **Which option changes a `fetch()` request to POST?** `method: "POST"`.
- **What does `Content-Type` identify?** The format of the body being sent. Use `application/json` for a JSON body.
- **How do you turn a JavaScript object into a JSON request body?** Use `JSON.stringify()` to produce JSON text.
- **What should you check if a request uses the wrong HTTP method?** Check the endpoint's expected method, the URL, and the request body.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/get-post-api-data/)
- [Word game project notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/project)
- [MDN Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [RFC 9110 §15.5.6](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.6)
