import type { PyError } from "./protocol";

export interface FriendlyError {
  type: string;
  line?: number | null;
  /** Python's own one-line message, e.g. "name 'pritn' is not defined". */
  message: string;
  /** Plain-English explanation of this kind of error. */
  explanation: string;
  /** Extra, situation-specific tip (optional). */
  tip?: string;
  /** "Did you mean …?" from Python, if any. */
  suggestion?: string;
  traceback: string;
}

const EXPLAIN: Record<string, string> = {
  NameError: "Python doesn't know this name. Check the spelling, or create the variable before using it.",
  UnboundLocalError:
    "You used a variable inside a function before giving it a value there. If you meant the outside variable, pass it into the function instead.",
  SyntaxError:
    "Python couldn't understand how this line is written. Look for a missing bracket, quote, colon or comma. The real mistake is often just before the spot shown.",
  IndentationError:
    "The spaces at the start of a line are off. Code inside if, for, while, def and class must be pushed in by the same amount (4 spaces is the habit).",
  TabError: "This code mixes tabs and spaces at the start of lines. Use only spaces (4 per level).",
  TypeError:
    "You used a value in a way its type doesn't allow, like adding a number to some text. Check the types, and convert with int(), float() or str() when needed.",
  ValueError: 'The type is right but the value isn\'t. For example int("abc"): "abc" is text, but it can\'t become a number.',
  IndexError: "You asked for a position that doesn't exist. A list with 3 items only has positions 0, 1 and 2.",
  KeyError: "That key isn't in the dictionary. Check the spelling and capital letters, or use .get(key, default) to be safe.",
  ZeroDivisionError: "You divided by zero, and that has no answer. Check the number after / , // or % before dividing.",
  AttributeError: "This value doesn't have that method or property. Check the spelling, and check what type the value really is.",
  EOFError: "Your code called input(), but the Input box ran out of lines. Type one value per line in the Input box, then run again.",
  RecursionError: "A function kept calling itself and never stopped. Make sure it has a base case that returns without calling itself.",
  ModuleNotFoundError: "Python can't find a module with that name. Check the spelling. Only Python's built-in modules are available here.",
  ImportError: "Python found the module, but not the name you asked for. Check the spelling after import.",
  FileNotFoundError: 'There\'s no file with that name. Check the name, or create the file first by opening it with "w" mode.',
  AssertionError: "An assert in your code failed, which means its condition was False.",
  OverflowError: "The number got too big for Python to handle in this calculation.",
  StopIteration: "You asked an iterator for the next value, but it had none left.",
  MemoryError: "Your code used too much memory. Look for a list or string that keeps growing forever.",
  RuntimeError: "Something went wrong while the code was running. Read Python's message above for details.",
  InternalError: "The Python engine hit a problem. It has been restarted, so try running again.",
  LoadError: "Python couldn't be downloaded. Check your internet connection, then try again.",
};

const DEFAULT_EXPLAIN = "Something went wrong while running your code. Read the message above. It usually says what Python didn't like.";

/** Situation-specific tips, matched against Python's message. */
const TIPS: Array<{
  when: (e: PyError) => boolean;
  tip: (e: PyError) => string;
}> = [
  {
    when: (e) => /can only concatenate str \(not "(int|float)"\) to str/.test(e.message),
    tip: () => 'Turn the number into text first with str(), or use an f-string like f"Total: {total}".',
  },
  {
    when: (e) => /unsupported operand type\(s\) for [+\-*/]+: '(int|float)' and 'str'/.test(e.message),
    tip: () => "One of these values is text. If it came from input(), wrap it in int() or float().",
  },
  {
    when: (e) => /'(\w+)' object is not callable/.test(e.message),
    tip: (e) =>
      `You put () after something that isn't a function. Maybe a variable has the same name as a function, like ${
        /'(\w+)' object/.exec(e.message)?.[1] === "str" ? "naming a variable str" : "naming a variable sum or list"
      }.`,
  },
  {
    when: (e) => /missing \d+ required positional argument/.test(e.message),
    tip: () => "You called the function with fewer values than it needs. Count the parameters in its def line.",
  },
  {
    when: (e) => /takes \d+ positional arguments? but \d+ (were|was) given/.test(e.message),
    tip: () => "You called the function with more values than it takes. Inside a class, remember the first parameter is self.",
  },
  {
    when: (e) => /invalid literal for int\(\) with base 10/.test(e.message),
    tip: (e) => {
      const v = /: (.*)$/.exec(e.message)?.[1] ?? "that text";
      return `int() can't turn ${v} into a whole number. If it has a decimal point, use float() instead.`;
    },
  },
  {
    when: (e) => /could not convert string to float/.test(e.message),
    tip: () => 'float() needs text that looks like a number, such as "3.5".',
  },
  {
    when: (e) => /'NoneType' object/.test(e.message),
    tip: () => "Something here is None. A common cause is a function that prints its answer instead of returning it.",
  },
  {
    when: (e) => /object is not subscriptable/.test(e.message),
    tip: () => "You used [ ] on a value that doesn't support it, like a number. Check what type the value is.",
  },
  {
    when: (e) => /object is not iterable/.test(e.message),
    tip: () => "You tried to loop over something that isn't a collection. To loop a number of times, use range(n).",
  },
  {
    when: (e) => /expected ':'/.test(e.message),
    tip: () => "Add a colon : at the end of lines that start with if, elif, else, for, while, def or class.",
  },
  {
    when: (e) => /was never closed/.test(e.message),
    tip: () => "A bracket was opened but never closed. Count your ( ) [ ] { } pairs.",
  },
  {
    when: (e) => /unterminated (triple-quoted )?string literal/.test(e.message),
    tip: () => 'A quote is missing. Text needs a quote at both ends, like "hello".',
  },
  {
    when: (e) => /Maybe you meant '==' /.test(e.message) || /cannot assign to/.test(e.message),
    tip: () => "Use == to compare two values. A single = gives a variable a value.",
  },
  {
    when: (e) => /Perhaps you forgot a comma/.test(e.message),
    tip: () => "Items in a list or a function call need commas between them.",
  },
  {
    when: (e) => /expected an indented block/.test(e.message),
    tip: () => "The line after a colon must be pushed in, usually by 4 spaces.",
  },
  {
    when: (e) => /unindent does not match/.test(e.message),
    tip: () => "This line's spaces don't line up with the lines above it.",
  },
  {
    when: (e) => /unexpected indent/.test(e.message),
    tip: () => "This line is pushed in but nothing above it opened a block. Remove the extra spaces.",
  },
  {
    when: (e) => e.type === "NameError" && /^name '(true|false|none)' /i.test(e.message),
    tip: () => "In Python these are written with a capital letter: True, False and None.",
  },
  {
    when: (e) => e.type === "NameError" && !/Did you mean/.test(e.message),
    tip: (e) => {
      const n = e.name ?? /name '(\w+)'/.exec(e.message)?.[1];
      return n ? `If ${n} is meant to be text, put it in quotes: "${n}".` : "";
    },
  },
];

export function toFriendly(e: PyError): FriendlyError {
  const suggestion = /Did you mean:? '?([^'?]+)'?\?/.exec(e.message)?.[1];
  const message = e.message.replace(/\.? ?Did you mean:? .*\?$/, "");
  const tip = TIPS.find((t) => t.when(e))?.tip(e) || undefined;
  let explanation = EXPLAIN[e.type] ?? DEFAULT_EXPLAIN;
  if (e.type === "NameError" && (e.name || /name '(\w+)'/.test(e.message))) {
    const n = e.name ?? /name '(\w+)'/.exec(e.message)?.[1];
    explanation = `Python doesn't know the name "${n}". Check the spelling, or create the variable before using it.`;
  }
  return {
    type: e.type,
    line: e.line,
    message,
    explanation,
    tip,
    suggestion,
    traceback: e.traceback,
  };
}
