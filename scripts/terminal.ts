import { createInterface } from "node:readline";
import { Writable } from "node:stream";

/** The input closed before a question was answered. */
export class InputEndedError extends Error {}

export type Terminal = {
  ask: (label: string) => Promise<string>;
  /** Like `ask`, without showing what is typed. */
  askHidden: (label: string) => Promise<string>;
  close: () => void;
};

/** Reads answers line by line, from a keyboard or from piped input. */
export function openTerminal(): Terminal {
  const isTTY = Boolean(process.stdin.isTTY);
  let isHidden = false;

  // Readline echoes keystrokes through this, so muting it hides them.
  const output = new Writable({
    write(chunk, _encoding, done) {
      if (!isHidden) process.stdout.write(chunk);
      done();
    },
  });
  const reader = createInterface({
    input: process.stdin,
    output,
    terminal: isTTY,
    // Otherwise the up arrow could bring a password back on screen.
    historySize: 0,
  });
  // Created at once, so that no piped line is lost between questions.
  const lines = reader[Symbol.asyncIterator]();
  reader.on("SIGINT", () => reader.close());

  async function read(label: string, hidden: boolean): Promise<string> {
    if (isTTY) {
      reader.setPrompt(label);
      reader.prompt();
    } else {
      process.stdout.write(label);
    }

    isHidden = hidden;
    const line = await lines.next();
    isHidden = false;
    if (hidden || !isTTY) process.stdout.write("\n");

    if (line.done) throw new InputEndedError("Cancelled: the input ended.");

    return line.value;
  }

  return {
    ask: (label) => read(label, false),
    askHidden: (label) => read(label, true),
    close: () => reader.close(),
  };
}
