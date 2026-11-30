greedy

# til

a

bi search is tricky.

what if such index doesnt exist in closed interval l, r? maybe you should resolve to l - 1.

what if mid resolves to l? and l in turn resolves to mid, causing inf loop? you should not let that happen. a common workaround is to take ceil of avg.

# wonderings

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

# skipped


# upsolved


