// Reverse the lines of a text file, keeping every byte of every line.
//
// Contract (make.fun grader):
//   - Started with no argument: read the single file in the input directory
//     (MAKEFUN_INPUT_DIR, or /input by default) and write the answer to the
//     output directory (MAKEFUN_OUTPUT_DIR, or /output by default) under the
//     same id with a .out extension.
//   - With a file path as the first argument (the brief's form): read that
//     file and write the reversed lines to standard output.
//   - Only the byte 0x0A ends a line. A carriage return, a byte-order mark,
//     NUL, control characters and every other byte belong to their line and
//     are written back exactly where they were.
//   - A newline at the end of the file ends the last line; no extra empty
//     line follows it. A last line without a newline still gets one in the
//     answer. An empty file produces an empty file (which is still written).
//
// The whole file is handled as raw bytes, never decoded to text, so no
// character can be dropped, repaired or split across a boundary. The
// answer is assembled into one buffer of exactly the right size and
// written with a single synchronous write, so the output is complete
// before the process ends.

const fs = require("node:fs");
const path = require("node:path");

const NEWLINE = 0x0a;

// Split `data` into lines (without their terminating newline) and return
// them reversed, each followed by a single LF, as one buffer.
function reverseLines(data) {
  // Collect the [start, end) byte range of every line. `end` excludes the
  // newline; a line's bytes are data[start..end).
  const starts = [];
  const ends = [];
  let start = 0;
  let at = data.indexOf(NEWLINE, 0);
  while (at !== -1) {
    starts.push(start);
    ends.push(at);
    start = at + 1;
    at = data.indexOf(NEWLINE, start);
  }
  // Whatever remains after the last newline is a final line too, unless
  // the file ended exactly on a newline (then there is nothing left).
  if (start < data.length) {
    starts.push(start);
    ends.push(data.length);
  }

  // The answer is the file's bytes plus one LF per line. Every line in the
  // file already ends with a newline except possibly the last one, so the
  // answer is exactly as long as the file, or one byte longer when the
  // file has no newline at its end. Allocate once and copy each line in
  // reverse order.
  const needsFinalNewline =
    data.length > 0 && data[data.length - 1] !== NEWLINE;
  const out = Buffer.allocUnsafe(data.length + (needsFinalNewline ? 1 : 0));
  let pos = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const len = ends[i] - starts[i];
    data.copy(out, pos, starts[i], ends[i]);
    pos += len;
    out[pos] = NEWLINE;
    pos += 1;
  }
  return out;
}

function main() {
  const inputArg = process.argv[2];
  if (inputArg) {
    // The brief's form: path on the command line, answer on stdout.
    const data = fs.readFileSync(inputArg);
    fs.writeSync(1, reverseLines(data));
    return;
  }

  // The grader's form: one file in the input directory, answer in the
  // output directory under the same id with a .out extension.
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const names = fs.readdirSync(inputDir).filter((name) => {
    const full = path.join(inputDir, name);
    return fs.statSync(full).isFile();
  });
  if (names.length !== 1) {
    throw new Error(`expected exactly one input file in ${inputDir}, found ${names.length}`);
  }
  const inputName = names[0];
  const data = fs.readFileSync(path.join(inputDir, inputName));
  const outputName = inputName.endsWith(".in")
    ? inputName.slice(0, -3) + ".out"
    : inputName + ".out";
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, outputName), reverseLines(data));
}

main();
