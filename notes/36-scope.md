# 36 Scope

Course time 06:05:12–06:15:25 · [Watch lesson](https://master.dev/courses/web-development-v3/scope/)

Scope determines where a variable name can be accessed in the code. To resolve a name, I look in the current scope first, then in the scopes that enclose it.

## Local scope inside a function

The parameter `number` and the local variable `result` are accessible inside the function. Outside, I can store the returned value in `answer`. Trying to read `result` directly from outside throws a `ReferenceError`.

```js
function addFive(number) {
  const result = number + 5;
  return result;
}
const answer = addFive(2);
console.log(answer); // 7
// console.log(result); // ReferenceError
```

## Block scope and outer variables

A `let` or `const` declared in an `if` or loop body is accessible in that block and its nested scopes. An `i` declared with `let` in the `for` header belongs to the loop. The enclosing `total` is available both inside and after it.

```js
let total = 0;
for (let i = 0; i < 3; i++) {
  total += 1;
}
console.log(total); // 3
// console.log(i); // ReferenceError
```

Scope describes where a name can be read. An inner function can keep using a captured variable after the outer function returns. This is possible through a closure.

## let, const, and var

| Declaration | When written inside an if block in a function | Reassignment |
| --- | --- | --- |
| `let` | Scoped to the block | Allowed |
| `const` | Scoped to the block | Disallowed |
| `var` | Scoped to the enclosing function | Allowed |

## Access before initialization

The interval from entering the scope until a `let` or `const` is initialized is called the temporal dead zone (TDZ). Reading it during that interval throws a `ReferenceError`. A `var` binding starts as `undefined`. Its initializer takes effect when execution reaches that line.

## Hoisting with function declarations

A declaration such as `function sayHi() { ... }` is available with its function value when the scope begins. I can call it earlier in that same scope. With `const sayHi = () => ...`, the binding must be initialized before I call it.

```js
sayHi(); // Hi!
function sayHi() {
  console.log('Hi!');
}
```

## Quiz review

- **What determines a variable’s scope?** The location and kind of declaration. A `let` or `const` inside a block belongs to that block.
- **How does `var` behave inside a block?** Inside a function, `var` is scoped to the enclosing function and is accessible beyond the block.
- **Can I read a block-local name directly after the block?** Code outside the block cannot access that name. A closure can still use the captured binding.
- **Which block-scoped declaration disallows reassignment?** `const`.
- **What happens if I read a `let` or `const` before initialization?** It throws a `ReferenceError`.
- **Why can I call a function declaration earlier in the code?** Hoisting makes its function value available at the start of the scope.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/scope/)
- [Scope](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/scope)
- [MDN let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
- [MDN var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var)
- [MDN function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function)
- [MDN Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
