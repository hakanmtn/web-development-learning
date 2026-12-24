# 37 Scope Example

Course time 06:15:26–06:21:50 · [Watch lesson](https://master.dev/courses/web-development-v3/scope-example/)

For each `console.log()` in the example, I locate the variable’s declaration. Inner code can read a binding from an enclosing scope. Reading an inner binding directly from outside its scope throws a `ReferenceError`.

## Run the example

The four lines that throw are commented out below so I can see the outputs of the loop and the function in one run.

```js
const A = 'A';
let F;

function doStuff(B) {
  const C = 'C';
  let H = 'H';
  console.log(B);
  if (true) {
    const D = 'D';
    H = 'something else';
  }
  // console.log(D);
  console.log(H);
  F = 'F';
}

let E = 0;
while (E < 3) {
  E++;
  const G = 'G';
  console.log(A);
}
console.log(E);
// console.log(G);
doStuff('B');
// console.log(B);
// console.log(C);
console.log(F);
```

The console logs `A`, `A`, `A`, `3`, `B`, `something else`, and `F` in order. With all four error lines enabled, the first uncaught error occurs at `console.log(G)`. That run never reaches `doStuff('B')`.

## Where each name can be read

The assignments to `H` and `F` update existing bindings. Scope follows the original declaration. After `let F;` executes, `F` can be read and its value is `undefined` until the assignment.

| Name | Declared in | Result in the example |
| --- | --- | --- |
| `A` | Outer scope | Visible from the `while` body. Logs `A` three times. |
| `B` | `doStuff` parameter | Logs `B` inside the call. Outside, `ReferenceError`. |
| `C` | `doStuff` body | Outside the function, `ReferenceError`. |
| `D` | `if` block | `ReferenceError` outside the `if`, even inside the function. |
| `E` | Outside the `while` loop | Incremented inside the loop. Logs `3` afterward. |
| `F` | Outside `doStuff` | Assigned inside the function. Logs `F` after the call. |
| `G` | `while` body | After the loop, `ReferenceError`. |
| `H` | `doStuff` body | Updated inside `if`. Logs `something else` after that block. |

## Quiz review

- **What determines a variable’s lexical scope?** The location and kind of declaration. Scope determines where the name can be read or updated.
- **Can I read `D` or `G` after its block?** Neither can be read directly from outside its block. Both throw a `ReferenceError` in this example.
- **Does reassignment change scope?** `let` allows reassignment. In the quiz, `F = 'value'` updates the outer `F`, so the later log prints `value`.
- **Where can I access parameter `B`?** Inside `doStuff`. It cannot be read by name from outside the function.
- **When can I read a `let` binding?** After initialization, in its scope and nested scopes. Executing `let F;` initializes `F` to `undefined`.
- **Can the loop read `E`, which was declared outside?** Yes. The loop is nested in the scope that declares `E`.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/scope-example/)
- [Scope](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/scope)
