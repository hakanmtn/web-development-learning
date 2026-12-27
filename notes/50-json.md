# 50 JSON

Course time 08:54:48–09:10:09 · [Watch lesson](https://master.dev/courses/web-development-v3/json/)

JSON (JavaScript Object Notation) is a language-independent text format commonly used to exchange data between a frontend and a backend.

## Browser and server

Frontend code runs in the user's browser. Backend code runs on a server. A browser can request more data without reloading the page. For example, it can fetch just the items it needs to extend a product list.

The lesson introduces these requests under the historical name AJAX (Asynchronous JavaScript and XML). The browser and server can also exchange data in JSON.

## JSON values and syntax

JSON supports objects, arrays, numbers, strings, booleans (`true` and `false`), and `null`. Use double quotes around object keys and string values. Write numbers, booleans, and `null` without quotes.

JSON looks like JavaScript object syntax. A trailing comma after the last property or array element makes the JSON invalid. Write a double quote inside a string as `\"`.

```json
{
  "name": "Milo",
  "age": 4,
  "adopted": false,
  "tags": ["small"],
  "location": { "city": "Berlin" },
  "owner": null
}
```

## Read JSON with JSON.parse()

`JSON.parse()` converts valid JSON text to the corresponding JavaScript value. The example produces an object. `JSON.parse("null")` returns `null`. Invalid JSON text throws a `SyntaxError`.

```js
const responseText = '{"name":"Milo","location":{"city":"Berlin"}}';
const pet = JSON.parse(responseText);

console.log(pet.location.city); // Berlin
```

## Write JSON with JSON.stringify()

`JSON.stringify()` converts a JavaScript value to JSON text. The default output is compact. The second argument, `replacer`, can select properties or transform values. Pass `null` to skip this step.

```js
const pet = { name: "Milo", age: 4 };

console.log(JSON.stringify(pet));
// {"name":"Milo","age":4}

console.log(JSON.stringify(pet, null, 2));
// {
//   "name": "Milo",
//   "age": 4
// }
```

The third argument, `space`, controls indentation. The `2` in this example adds two spaces per nesting level.

## Quiz review

- **What does JSON stand for, and what is it used for?** JavaScript Object Notation. A browser and server can exchange structured data in this text format.
- **Which value types does JSON support?** Object, array, number, string, boolean, and `null`.
- **Which way do `parse()` and `stringify()` convert?** `JSON.parse()` reads a JavaScript value from JSON text. `JSON.stringify()` writes a JavaScript value as JSON text.
- **What are the quote and comma rules in JSON?** Keys and string values require double quotes. A comma after the last property or item is invalid.
- **What does the `2` do in `JSON.stringify(value, null, 2)`?** It indents the output by two spaces per level.
- **Where do frontend and backend code run?** Frontend code runs in the user's browser. Backend code runs on the server.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/json/)
- [JSON lesson notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/json)
- [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259)
- [MDN JSON.stringify()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)
