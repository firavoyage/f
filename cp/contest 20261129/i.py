from math import comb

n, m = map(int, input().split())

a = dict()
b = dict()
for i in range(n):
    a[i], b[i] = map(int, input().split())

# a = map(int, input().split())
# b = map(int, input().split())

result = 1
for i in range(n):
    result *= comb(a[i], b[i])
    result %= m

print(result)
