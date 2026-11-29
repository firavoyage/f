n = int(input())

a, b, c = map(int, input().split())

from math import gcd

def lcm(a, b):
    return a * b // gcd(a, b)

count = 0

count += n // a
count += n // b
count += n // c

count -= n // lcm(a, b) * 2
count -= n // lcm(a, c) * 2
count -= n // lcm(c, b) * 2

count += n // lcm(lcm(a, b), c) * 4

print(count)
