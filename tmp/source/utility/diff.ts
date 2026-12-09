import { HASH_SEP, type served_row } from 'utility/hashline'

export type line_op = { type: 'same' | 'remove' | 'add'; a: number; b: number }

// plain LCS line ops. files are small enough for the quadratic table; a huge pair
// falls back to a wholesale replace so the tool never stalls.
export function line_ops(a: string[], b: string[]) {
  let n = a.length
  let m = b.length

  if (n * m > 1_000_000) {
    let ops: line_op[] = []
    for (let i = 0; i < n; i++) ops.push({ type: 'remove', a: i, b: 0 })
    for (let j = 0; j < m; j++) ops.push({ type: 'add', a: n, b: j })
    return ops
  }

  let width = m + 1
  let dp = new Uint32Array((n + 1) * width)
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i * width + j] =
        a[i] == b[j]
          ? dp[(i + 1) * width + j + 1] + 1
          : Math.max(dp[(i + 1) * width + j], dp[i * width + j + 1])
    }
  }

  let ops: line_op[] = []
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (a[i] == b[j]) {
      ops.push({ type: 'same', a: i, b: j })
      i++
      j++
    } else if (dp[(i + 1) * width + j] >= dp[i * width + j + 1]) {
      ops.push({ type: 'remove', a: i, b: j })
      i++
    } else {
      ops.push({ type: 'add', a: i, b: j })
      j++
    }
  }
  while (i < n) {
    ops.push({ type: 'remove', a: i, b: j })
    i++
  }
  while (j < m) {
    ops.push({ type: 'add', a: i, b: j })
    j++
  }

  return ops
}

// renders ` HASH│line` context and `+HASH│line` rows, ` HASH│line` removals, and
// collapses untouched gaps. same/add rows are returned as fresh served rows.
export function render_diff(
  old_lines: string[],
  new_lines: string[],
  old_anchors: string[],
  new_anchors: string[],
  context = 2,
) {
  let ops = line_ops(old_lines, new_lines)
  let keep = set()

  for (let k = 0; k < ops.length; k++) {
    if (ops[k].type == 'same') continue
    for (let d = -context; d <= context; d++) {
      let x = k + d
      if (x >= 0 && x < ops.length) keep.add(x)
    }
  }

  let output: string[] = []
  let rows: served_row[] = []
  let skipped = 0

  function flush_gap() {
    if (skipped > 0) output.push(` ... [${skipped} lines untouched] ...`)
    skipped = 0
  }

  for (let k = 0; k < ops.length; k++) {
    let op = ops[k]
    if (!has(keep, k)) {
      skipped++
      continue
    }
    flush_gap()

    if (op.type == 'same') {
      output.push(` ${new_anchors[op.b]}${HASH_SEP}${new_lines[op.b]}`)
      rows.push({ anchor: new_anchors[op.b], line: new_lines[op.b], number: op.b + 1 })
    } else if (op.type == 'add') {
      output.push(`+${new_anchors[op.b]}${HASH_SEP}${new_lines[op.b]}`)
      rows.push({ anchor: new_anchors[op.b], line: new_lines[op.b], number: op.b + 1 })
    } else {
      output.push(`-${old_anchors[op.a]}${HASH_SEP}${old_lines[op.a]}`)
    }
  }

  flush_gap()

  return { diff: output.join('\n'), rows }
}
