[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/indriyanipamungkasstock-boop/makefun-reverse-lines-20261230/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/indriyanipamungkasstock-boop/makefun-reverse-lines-20261230/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

# Reverse the Lines of a File

Entry for the make.fun bounty
[First to pass: reverse the lines of a file](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
($2, first entry to pass every hidden test wins).

## What it does

`main.ts` (Node.js 22) reads a text file and writes its lines in reverse
order, each line keeping exactly the bytes it had.

- Only the byte `0x0A` (LF) ends a line. Carriage returns, byte-order marks,
  NUL bytes, control characters and every other byte belong to their line
  and are written back unchanged.
- A newline at the end of the file ends the last line — no extra empty line
  follows it. A last line without a newline still gets one in the answer.
- An empty input produces an empty output file (which is still written).

## How it works

The program works purely on raw bytes — the file is never decoded to text,
so no character can be dropped, repaired, or split across a boundary. It
scans the input once for newline bytes, records each line's byte range,
then copies the lines in reverse order into a single output buffer of
exactly the right size and writes it with one synchronous write. This
keeps it fast and linear even on the largest allowed files (1,000,000
lines, 10,000,000 bytes).

## Usage

Grader form (no argument): reads the single file in `/input` and writes
the answer to `/output` under the same id with a `.out` extension
(`MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` override the directories).

```sh
node main.ts
```

Brief form (path argument): reads that file and writes the reversed lines
to standard output.

```sh
node main.ts input.txt
```

## License

MIT — see [LICENSE](LICENSE).
