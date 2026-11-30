contest lanqiao sim

# background

in the computer w only devcpp, py idle, and ellipse,

cpp11 default and only up to 14. (i almost forget the compiler flag `-std=c++14`)

and on ux, you have to both enable the compiler flag and type the flag (rather than seeing empty as disabled and if any, enabled)

no autocomplete.

i learned to use short abbr var names and write comments, rather than self explanatory names. <!-- e.g. pcnl: previous minimum cost not using last element -->

and, for some reason, gcd lcm doesnt exist and i dont really know the exact the impl. (though i remember sth like a b to b a%b)

<!-- upd: interesting, in cpp17 it seems, on numeric `#if __cplusplus >= 201703L` -->

# til

- `std::sort(pointer to begin, pointer to  end)`, not `std::sort(a, a + l, a + r + 1)`
- better to copy prev directly when needed, in recursive optimization. dont have to play tricks.
- (`getline` and `cin.getline` are different it seems)
