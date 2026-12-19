import type { Lesson } from "../types.ts";
import VISUALS from "./visuals.ts";
import TALKS from "./talks.ts";

const lesson: Lesson = {
  id: "project-library",
  level: 3,
  kind: "project",
  title: "Project: Library system",
  summary: "Books, members, borrowing rules and an overdue report.",
  glyph: "❖",
  topic: "Project",
  minutes: 35,

  visual: VISUALS["project-library"],
  talk: TALKS["project-library"],

  idea: {
    text: [
      "Build the brain of a small library: books, members, borrowing and returning, with clear errors when something isn't allowed.",
      "It brings Level 3 together: **dataclasses** and **type hints** for clean records, a **custom exception** for the library's rules, a **dictionary** for O(1) lookups by ID, and a **generator** for the overdue report.",
      "Three steps: the Book record, the Library with its rules, then the overdue report.",
    ],
    example: {
      title: "The college library counter",
      text: [
        "The librarian keeps a register of every book by its ID, notes who has which book, and politely refuses if you ask for one that's already out.",
        "Your program is that register, and it never loses a page.",
      ],
    },
  },

  example: {
    intro: "A working mini library: a dataclass, a custom error, a dict of books and a generator. Run it, then read how each piece is used.",
    code: `from dataclasses import dataclass

class LibraryError(Exception):
    pass

@dataclass
class Book:
    book_id: str
    title: str
    author: str
    borrowed_by: str | None = None

class Library:
    def __init__(self) -> None:
        self.books: dict[str, Book] = {}

    def add(self, book: Book) -> None:
        self.books[book.book_id] = book

    def borrow(self, book_id: str, member: str) -> None:
        book = self.books.get(book_id)
        if book is None:
            raise LibraryError(f"No book with id {book_id}")
        if book.borrowed_by:
            raise LibraryError(f"'{book.title}' is already out with {book.borrowed_by}")
        book.borrowed_by = member

    def available(self):
        for book in self.books.values():
            if book.borrowed_by is None:
                yield book.title

lib = Library()
lib.add(Book("B1", "Wings of Fire", "A. P. J. Abdul Kalam"))
lib.add(Book("B2", "The Guide", "R. K. Narayan"))
lib.borrow("B1", "Asha")

try:
    lib.borrow("B1", "Ravi")
except LibraryError as e:
    print("Sorry:", e)

print("On the shelf:", list(lib.available()))
`,
    tryThis: ["Borrow a book ID that doesn't exist, like `\"B9\"`.", "Add a third book and print what's available."],
  },

  keyPoints: [
    "A custom error takes one line: `class LibraryError(Exception): pass`. Raise it with a clear message.",
    "Keep books in a dict keyed by ID, so finding one is O(1) instead of a search through a list.",
    "A generator method (with `yield`) can produce reports without building big lists first.",
    "Keep each method small, with one job: add, borrow, return, report.",
  ],
  mistake: {
    title: "Searching a list on every lookup",
    wrong: `def find(self, book_id):
    for b in self.book_list:      # O(n) every time
        if b.book_id == book_id:
            return b`,
    right: `def find(self, book_id):
    return self.books.get(book_id)   # dict lookup: O(1)`,
    why: "With thousands of books, a list search on every borrow and return adds up. A dictionary keyed by ID jumps straight to the book.",
  },

  predict: {
    code: `class LibraryError(Exception):
    pass

try:
    raise LibraryError("Book is already out")
except Exception as e:
    print(type(e).__name__, "-", e)
`,
    options: ["LibraryError - Book is already out", "Exception - Book is already out", "Book is already out", "LibraryError"],
    answer: 0,
    explanation: "`except Exception` catches it because LibraryError *is* an Exception, but the object is still a LibraryError, and printing it shows its message.",
  },

  exercises: [
    {
      id: "library-1",
      title: "The Book record",
      difficulty: "easy",
      prompt: [
        "Make a dataclass `Book` with `book_id: str`, `title: str`, `author: str` and `copies: int` that defaults to `1`.",
        "Add a method `label()` that returns `f\"{book_id}: {title} by {author}\"`.",
      ],
      starter: `from dataclasses import dataclass

# Write the Book dataclass here


b = Book("B1", "Wings of Fire", "A. P. J. Abdul Kalam")
print(b.label(), b.copies)
`,
      tests: `
import dataclasses as _dc
assert _dc.is_dataclass(Book), "Put @dataclass above class Book."
_b = Book("B1", "Wings of Fire", "A. P. J. Abdul Kalam")
assert _b.copies == 1, f"copies should default to 1, but it is {_b.copies!r}."
assert _b.label() == "B1: Wings of Fire by A. P. J. Abdul Kalam", f"label() should be 'B1: Wings of Fire by A. P. J. Abdul Kalam', but it is {_b.label()!r}."
assert Book("B2", "Godaan", "Premchand", 3).copies == 3, "copies should be the 4th field."
`,
      hints: [
        "`@dataclass` then `class Book:` with the four typed fields, `copies: int = 1` last.",
        "`def label(self) -> str: return f\"{self.book_id}: {self.title} by {self.author}\"`",
      ],
      solution: `from dataclasses import dataclass

@dataclass
class Book:
    book_id: str
    title: str
    author: str
    copies: int = 1

    def label(self) -> str:
        return f"{self.book_id}: {self.title} by {self.author}"


b = Book("B1", "Wings of Fire", "A. P. J. Abdul Kalam")
print(b.label(), b.copies)
`,
    },
    {
      id: "library-2",
      title: "Borrowing rules",
      difficulty: "medium",
      prompt: [
        "Finish the `Library` class. Books are stored in `self.books` (id → title), and loans in `self.loans` (id → member).",
        "`borrow(book_id, member)`: raise `LibraryError(\"Unknown book\")` if the id isn't in the library, and `LibraryError(\"Already borrowed\")` if someone has it. Otherwise record the loan.",
        "`return_book(book_id)`: raise `LibraryError(\"Not borrowed\")` if it isn't out; otherwise remove the loan. `who_has(book_id)` returns the member's name, or `None`.",
      ],
      starter: `class LibraryError(Exception):
    pass


class Library:
    def __init__(self):
        self.books = {}
        self.loans = {}

    def add(self, book_id, title):
        self.books[book_id] = title

    def borrow(self, book_id, member):
        pass

    def return_book(self, book_id):
        pass

    def who_has(self, book_id):
        pass


lib = Library()
lib.add("B1", "Wings of Fire")
lib.borrow("B1", "Asha")
print(lib.who_has("B1"))
`,
      tests: `
_lib = Library()
_lib.add("B1", "Wings of Fire")
_lib.add("B2", "The Guide")
_lib.borrow("B1", "Asha")
assert _lib.who_has("B1") == "Asha", f"After Asha borrows B1, who_has('B1') should be 'Asha', but it is {_lib.who_has('B1')!r}."
assert _lib.who_has("B2") is None, "Nobody has B2, so who_has('B2') should be None."
for _args, _msg in [(("B1", "Ravi"), "Already borrowed"), (("B9", "Ravi"), "Unknown book")]:
    try:
        _lib.borrow(*_args)
    except LibraryError as _e:
        assert str(_e) == _msg, f"borrow{_args} should raise LibraryError('{_msg}'), but the message was {str(_e)!r}."
    else:
        assert False, f"borrow{_args} should raise LibraryError('{_msg}')."
_lib.return_book("B1")
assert _lib.who_has("B1") is None, "After return_book('B1'), nobody should have it."
try:
    _lib.return_book("B1")
except LibraryError as _e:
    assert str(_e) == "Not borrowed", f"Returning a book that isn't out should raise LibraryError('Not borrowed'), got {str(_e)!r}."
else:
    assert False, "Returning a book that isn't out should raise LibraryError('Not borrowed')."
`,
      hints: [
        "In `borrow`: `if book_id not in self.books: raise LibraryError(\"Unknown book\")`, then `if book_id in self.loans: raise LibraryError(\"Already borrowed\")`, then `self.loans[book_id] = member`.",
        "`return_book`: check `if book_id not in self.loans:` then `del self.loans[book_id]`. `who_has`: `return self.loans.get(book_id)`.",
      ],
      solution: `class LibraryError(Exception):
    pass


class Library:
    def __init__(self):
        self.books = {}
        self.loans = {}

    def add(self, book_id, title):
        self.books[book_id] = title

    def borrow(self, book_id, member):
        if book_id not in self.books:
            raise LibraryError("Unknown book")
        if book_id in self.loans:
            raise LibraryError("Already borrowed")
        self.loans[book_id] = member

    def return_book(self, book_id):
        if book_id not in self.loans:
            raise LibraryError("Not borrowed")
        del self.loans[book_id]

    def who_has(self, book_id):
        return self.loans.get(book_id)


lib = Library()
lib.add("B1", "Wings of Fire")
lib.borrow("B1", "Asha")
print(lib.who_has("B1"))
`,
    },
    {
      id: "library-3",
      title: "Overdue report",
      difficulty: "tricky",
      prompt: [
        "Write a **generator** `overdue(loans, today)`. Each loan is a dict like `{\"member\": \"Asha\", \"title\": \"The Guide\", \"due\": date(2025, 3, 1)}`.",
        "Yield one line for every loan that is past its due date: `f\"{member}: {title}, {days} days late, fine Rs {days * 2}\"`.",
        "Yield the **most late first**. Loans that aren't late yet are left out.",
      ],
      starter: `from datetime import date

def overdue(loans, today):
    pass

loans = [
    {"member": "Asha", "title": "The Guide", "due": date(2025, 3, 1)},
    {"member": "Ravi", "title": "Godaan", "due": date(2025, 2, 20)},
    {"member": "Meera", "title": "Gitanjali", "due": date(2025, 3, 20)},
]
for line in overdue(loans, date(2025, 3, 10)):
    print(line)
`,
      tests: `
import inspect as _inspect
from datetime import date as _date
_loans = [
    {"member": "Asha", "title": "The Guide", "due": _date(2025, 3, 1)},
    {"member": "Ravi", "title": "Godaan", "due": _date(2025, 2, 20)},
    {"member": "Meera", "title": "Gitanjali", "due": _date(2025, 3, 20)},
]
_got = list(overdue(_loans, _date(2025, 3, 10)) or [])
_want = ["Ravi: Godaan, 18 days late, fine Rs 36", "Asha: The Guide, 9 days late, fine Rs 18"]
assert _got == _want, f"Expected {_want}, but got {_got!r}."
assert list(overdue(_loans, _date(2025, 2, 1)) or []) == [], "On 1 Feb nothing is late yet, so nothing should be yielded."
assert _inspect.isgeneratorfunction(overdue), "Make overdue a generator: use yield for each line."
`,
      hints: [
        "First collect the late ones: `late = [(( today - l[\"due\"]).days, l) for l in loans if l[\"due\"] < today]`, then sort with `key=lambda x: -x[0]`.",
        "Loop over the sorted list and `yield f\"{l['member']}: {l['title']}, {days} days late, fine Rs {days * 2}\"`.",
      ],
      solution: `from datetime import date

def overdue(loans, today):
    late = [((today - l["due"]).days, l) for l in loans if l["due"] < today]
    for days, l in sorted(late, key=lambda x: -x[0]):
        yield f"{l['member']}: {l['title']}, {days} days late, fine Rs {days * 2}"

loans = [
    {"member": "Asha", "title": "The Guide", "due": date(2025, 3, 1)},
    {"member": "Ravi", "title": "Godaan", "due": date(2025, 2, 20)},
    {"member": "Meera", "title": "Gitanjali", "due": date(2025, 3, 20)},
]
for line in overdue(loans, date(2025, 3, 10)):
    print(line)
`,
    },
  ],

  quiz: [
    {
      question: "How do you make your own exception type?",
      options: ["def LibraryError(): ...", "class LibraryError(Exception): pass", "raise new Error()", "Exception.make(\"LibraryError\")"],
      answer: 1,
      explanation: "A class that inherits from Exception is all it takes. It can be raised and caught like any built-in error.",
    },
    {
      question: "Why keep books in a dict keyed by ID?",
      options: ["Dicts use less memory", "Finding a book by ID is O(1) instead of searching a list", "Lists can't hold objects", "To keep them sorted"],
      answer: 1,
      explanation: "A dictionary jumps straight to the key. A list would be checked item by item.",
    },
    {
      question: "If `available()` is a generator, what does `list(lib.available())` do?",
      options: ["Nothing at all", "Runs the generator and collects every value into a list", "Returns the generator itself", "Raises an error"],
      answer: 1,
      explanation: "`list()` keeps asking the generator for values until it's finished, and stores them all.",
    },
  ],
};

export default lesson;
