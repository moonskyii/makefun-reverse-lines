import { readFileSync, writeFileSync, readdirSync } from "node:fs";

function reverseLines(data: Buffer): Buffer {
  if (data.length === 0) return data;
  const starts: number[] = [0];
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10 && i + 1 < data.length) starts.push(i + 1);
  }
  const endsWithNewline = data[data.length - 1] === 10;
  const out = Buffer.alloc(data.length + (endsWithNewline ? 0 : 1));
  let pos = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const start = starts[k];
    let end = k + 1 < starts.length ? starts[k + 1] - 1 : data.length;
    if (k === starts.length - 1 && endsWithNewline) end = data.length - 1;
    data.copy(out, pos, start, end);
    pos += end - start;
    out[pos++] = 10;
  }
  return out;
}

const arg = process.argv[2];
if (arg) {
  process.stdout.write(reverseLines(readFileSync(arg)));
} else {
  const name = readdirSync("/input").find((n) => n.endsWith(".in")) as string;
  const id = name.slice(0, -3);
  writeFileSync(`/output/${id}.out`, reverseLines(readFileSync(`/input/${name}`)));
}
