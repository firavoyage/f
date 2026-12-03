def fibonacci(n):
    seq = [0, 1]
    while len(seq) < n:
        seq.append(seq[-1] + seq[-2])
    return seq[:n]

if __name__ == "__main__":
    result = fibonacci(20)
    with open("fib_result.txt", "w") as f:
        f.write(", ".join(map(str, result)))
    print("Fibonacci sequence generated and saved to fib_result.txt")
