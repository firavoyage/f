greedy

# til

a

bi search is tricky.

what if such index doesnt exist in closed interval l, r? maybe you should resolve to l - 1.

what if mid resolves to l? and l in turn resolves to mid, causing inf loop? you should not let that happen. a common workaround is to take ceil of avg.

j

`dict.count()` `max_queue.size()` <!-- yeah... but why. -->

a direct access to uninitialized dict would result to zero. <!-- it seems... -->

know what you use to access. use dict when needed.
index, or value.

k

create some useful samples of your own.

t

for `solve(n)`,

you may comment out readint n,
wrap it inside an iteration from 1 to some max n,
and replace return w continue, if possible
and observe

you may just define as `solve_(n)` instead.
clearer.

# wonderings

j

how do i create vector n of vector m?

ideally wo explicit looping and reserving.

# skipped

~~j~~

weird re.

# upsolved

# thoughts

c

quite weird.

```cpp
  char a[n + 5];
  // vector<char> a[n + 5];

    char c = a[i];
    // auto c = a[i];

    if(c == 'U'){
      u_count += 1;
    }
```

ah, interesting, how could i declare

```
  each(i, 1, n) {
    readchar(a[i]);
  }

Expands to:

char a[i]; read(a[i]);
```

wo error? well i can it seems.

---

d/m

> a template literal must not ref var length array type

---

cpp autocomplete in vscode can eat pairing paren. idk.


