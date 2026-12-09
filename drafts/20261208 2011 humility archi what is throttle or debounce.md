# what is throttle or debounce

Throttle and debounce are two techniques for controlling how often a function runs in response to events that fire rapidly, like scrolling, resizing a window, typing, or mouse movement.

**Debounce**

Debounce waits until the events stop for a set amount of time before running the function. Each new event resets the timer, so the function runs only once, after activity has settled.

- Example: A search box that waits until you stop typing for 300 ms before sending a request.
- Analogy: An elevator that waits a few seconds after the last person enters before closing the doors.

**Throttle**

Throttle runs the function at most once per set interval, no matter how many events fire. It guarantees regular execution while the events keep coming.

- Example: A scroll handler that checks your position at most every 100 ms.
- Analogy: A faucet that releases water at a steady maximum rate, no matter how hard you turn the handle.

**Quick comparison**

| | Debounce | Throttle |
|---|---|---|
| When it runs | After events stop | At regular intervals during events |
| Typical use | Search input, form validation, window resize end | Scroll, mousemove, game loop, resize updates |
| Runs during continuous activity? | No (waits) | Yes (periodically) |

**Simple JavaScript sketch**

```javascript
// Debounce: run fn only after `delay` ms of silence
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// Throttle: run fn at most once every `limit` ms
function throttle(fn, limit) {
  let inThrottle = false;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}
```

Libraries like Lodash provide `_.debounce` and `_.throttle` with more options, such as leading or trailing execution.