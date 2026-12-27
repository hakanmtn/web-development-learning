# 51 JSON APIs Overview

Course time 09:10:10–09:17:45 · [Watch lesson](https://master.dev/courses/web-development-v3/json-apis-overview/)

Lesson 50 covered converting JSON text to a JavaScript value. Here we look at how that text arrives in a server response and how the frontend uses it to update the page.

## APIs and endpoints

API stands for Application Programming Interface. A web API defines the addresses clients can call, the parameters they accept, and what responses to expect. An endpoint is a specific address within that interface.

The term API can also refer to the methods a JavaScript library exposes. This section focuses on web APIs provided by servers.

## Request and response in a weather app

The user enters a new ZIP code. The frontend sends a request to the example weather address `https://api.example.com/weather?zip=98109`. The server responds with JSON. The app parses the text with `JSON.parse()` and updates the temperature in the DOM without reloading the page.

The snippet shows the last two steps using sample response text. Save it in an HTML file and open it in a browser to see `75 °F`.

```html
<p id="temperature"></p>
<script>
  const responseText = '{"temperature":75,"units":"F"}';
  const weather = JSON.parse(responseText);
  const temperature = document.querySelector("#temperature");
  temperature.textContent = `${weather.temperature} °${weather.units}`;
</script>
```

## Who provides the API?

Your backend team can build the API. You can also use free or paid third-party APIs, such as weather and image services.

## Inspect a Dog API response in the browser

Open `https://dog.ceo/api/breeds/image/random` to see JSON containing the URL of a random dog photo. On success, `message` contains the image URL and `status` is `"success"`. Open the URL in `message` to view the photo.

## Send parameters in a query string

In a URL, `?` starts the query. A parameter is written as `key=value`, and `&` separates multiple pairs. In this example, `zip` tells the server which ZIP code to use and `day` specifies the day. Check the API documentation for supported names and values.

```text
https://api.example.com/weather?zip=98109&day=tomorrow
```

## Quiz review

- **What does API stand for, and what does a web API do?** Application Programming Interface. A web API defines how an application can perform operations such as requesting data from a server.
- **What is a query string for?** It passes extra parameters, such as a ZIP code or a day, to the server through the URL.
- **How are query parameters written and separated?** `?` starts the query, `=` joins a key to its value, and `&` separates pairs.
- **How does a new ZIP code update the page?** The frontend sends an API request, parses the JSON response text, and updates the weather information in the DOM.
- **Who can provide a web API?** Your backend team or a third-party service that offers public or paid access.
- **What does the Dog API random image endpoint return?** A JSON response with the URL of a random dog photo in the `message` property.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/json-apis-overview/)
- [AJAX course notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/ajax)
- [Dog API documentation](https://dog.ceo/dog-api/documentation/random)
