import { dayZero } from './day0Data'
import { phase1Practice } from './phase1Practice'
import { phase2Practice } from './phase2Practice'
import { phase2Days } from './phase2Data'
import { phase3Days } from './phase3Data'

/*
 * 15 Days Bootcamp: C Programming & DSA.
 * Phase 1 (Days 1-5) is here; Day 0 and Phases 2 and 3 are in their own files.
 * phase1Practice and phase2Practice add `answers`, `practice` and `starter` to
 * Days 1-12 (format described there).
 *
 * Each day: { slug, title, phase, sections }
 * Optional: intro, realWorld, aiActivity, mistakes, selfCheck, answers,
 *           starter, practice, checklist, appendix ({ title, intro, sections }), next
 *
 * Section blocks (see BootcampContent.jsx):
 *   { text }            paragraph          { code }          C code with a copy button
 *   { list }            bullet points      { output }        program output or a text diagram;
 *                                                           `label` replaces "Output" ("" hides it)
 *   { steps }           numbered list      { table }         { head, rows }
 * Text between `backticks` is shown as inline code.
 * Code uses String.raw so \n and \0 appear exactly as you type them in C.
 */
let c = String.raw

let phase1 = "Phase 1: C Programming"

let phase1Days = [
    {
        slug: "day-1",
        title: "Day 1: C Basics",
        phase: phase1,
        sections: [
            {
                title: "How to use these notes",
                blocks: [
                    { text: "Phase 1 of the bootcamp is five days of C programming. Each day is split into topics. Every topic has:" },
                    {
                        list: [
                            "Notes: the idea explained in simple words",
                            "Example: a short program you should type out and run yourself (don't copy-paste)",
                            "Common mistakes: errors beginners make most often"
                        ]
                    },
                    { text: "Each day ends with a self-check. If you can't answer a question, re-read that topic before moving on." },
                    { text: "Compile every program like this:" },
                    { code: "gcc -Wall program.c -o program\n./program" },
                    { text: "`-Wall` turns on warnings. Treat every warning as a bug to fix." }
                ]
            },
            {
                title: "1.1 What is C and how a program runs",
                blocks: [
                    { text: "C is a fast, low-level programming language. Operating systems (Linux, Windows), databases and embedded devices are written in C. Learning C teaches you how a computer actually works with memory." },
                    { text: "A C program goes through these steps:" },
                    {
                        steps: [
                            "Write the code in a `.c` file.",
                            "Compile it with `gcc`. The compiler checks for errors and turns your code into machine code.",
                            "Run the program that the compiler produced."
                        ]
                    }
                ]
            },
            {
                title: "1.2 Structure of a C program",
                blocks: [
                    {
                        code: c`#include <stdio.h>             // header file: gives us printf and scanf

int main(void) {               // every program starts running from main
    printf("Hello, World!\n"); // print text; \n means new line
    return 0;                  // 0 tells the system the program ended normally
}`
                    },
                    { output: "Hello, World!" },
                    { text: "Remember:" },
                    {
                        list: [
                            "Every statement ends with a semicolon `;`.",
                            "Code blocks go inside curly braces `{ }`.",
                            "`//` starts a single-line comment; `/* ... */` is a multi-line comment."
                        ]
                    }
                ]
            },
            {
                title: "1.3 Variables and data types",
                blocks: [
                    { text: "A variable is a named box in memory that stores a value. You must declare its type before using it." },
                    {
                        table: {
                            head: ["Type", "Stores", "Example", "Format specifier", "Typical size"],
                            rows: [
                                ["`int`", "Whole numbers", "`int age = 20;`", "`%d`", "4 bytes"],
                                ["`float`", "Decimal numbers", "`float pi = 3.14;`", "`%f`", "4 bytes"],
                                ["`double`", "Decimal numbers (more precise)", "`double g = 9.81;`", "`%lf`", "8 bytes"],
                                ["`char`", "A single character", "`char grade = 'A';`", "`%c`", "1 byte"]
                            ]
                        }
                    },
                    { text: "Naming rules: names can have letters, digits and `_`, must not start with a digit, and are case-sensitive (`marks` and `Marks` are different). Use meaningful names like `totalMarks`, not `x`." }
                ]
            },
            {
                title: "1.4 Operators",
                blocks: [
                    {
                        table: {
                            head: ["Kind", "Operators", "Example"],
                            rows: [
                                ["Arithmetic", "`+ - * / %`", "`7 % 3` gives 1 (remainder)"],
                                ["Relational", "`== != > < >= <=`", "`a > b` gives 1 (true) or 0 (false)"],
                                ["Logical", "`&&` (and), `||` (or), `!` (not)", "`(a > 0) && (b > 0)`"],
                                ["Assignment", "`= += -= *= /=`", "`x += 5` means `x = x + 5`"],
                                ["Increment / decrement", "`++ --`", "`i++` adds 1 to `i`"]
                            ]
                        }
                    },
                    { text: "Integer division: when both numbers are `int`, the decimal part is dropped. `7 / 2` gives `3`, not `3.5`. Write `7.0 / 2` to get `3.5`." }
                ]
            },
            {
                title: "1.5 Input and output",
                blocks: [
                    { text: "`printf` prints to the screen. `scanf` reads from the keyboard." },
                    {
                        code: c`#include <stdio.h>

int main(void) {
    int a, b;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);                    // & gives scanf the address of the variable
    printf("Sum = %d\n", a + b);
    printf("Average = %.2f\n", (a + b) / 2.0); // %.2f prints 2 decimal places
    return 0;
}`
                    },
                    { label: "Sample run", output: "Enter two numbers: 7 8\nSum = 15\nAverage = 7.50" }
                ]
            },
            {
                title: "1.6 Decisions with if-else",
                blocks: [
                    {
                        code: c`if (condition) {
    // runs when condition is true
} else if (another condition) {
    // runs when the first is false and this one is true
} else {
    // runs when everything above is false
}`
                    },
                    { text: "Example: grade calculator" },
                    {
                        code: c`#include <stdio.h>

int main(void) {
    int marks;
    scanf("%d", &marks);

    if (marks >= 90) {
        printf("Grade A\n");
    } else if (marks >= 75) {
        printf("Grade B\n");
    } else if (marks >= 40) {
        printf("Pass\n");
    } else {
        printf("Fail\n");
    }
    return 0;
}`
                    },
                    { text: "Ternary operator: a short form of if-else for simple choices: `max = (a > b) ? a : b;`" }
                ]
            }
        ],
        mistakes: [
            "Writing `if (a = 5)` instead of `if (a == 5)`. A single `=` assigns; `==` compares.",
            "Forgetting `&` in `scanf`: `scanf(\"%d\", x)` will crash. Write `scanf(\"%d\", &x)`.",
            "Putting a semicolon after `if`: `if (x > 0);` ends the if statement right there.",
            "Using the wrong format specifier, such as `%d` for a `float`."
        ],
        selfCheck: [
            "What is the output of `printf(\"%d\", 17 % 5);`?",
            "Why does `5 / 2` give `2`? How do you get `2.5`?",
            "What is the difference between `=` and `==`?",
            "Write an if-else that prints whether a number is positive, negative or zero."
        ]
    },
    {
        slug: "day-2",
        title: "Day 2: Loops and switch",
        phase: phase1,
        sections: [
            {
                title: "2.1 Why loops?",
                blocks: [
                    { text: "A loop repeats a block of code. Instead of writing `printf` 100 times, you write it once inside a loop. Every loop has three parts: a start value, a condition to keep going, and an update that moves it toward the end." }
                ]
            },
            {
                title: "2.2 The for loop",
                blocks: [
                    { text: "Use `for` when you know how many times to repeat." },
                    {
                        code: c`for (int i = 1; i <= 5; i++) {
    printf("%d ", i);
}`
                    },
                    { output: "1 2 3 4 5" },
                    { text: "How it runs: set `i = 1` → check `i <= 5` → run the body → do `i++` → check again, until the condition is false." }
                ]
            },
            {
                title: "2.3 The while loop",
                blocks: [
                    { text: "Use `while` when you don't know in advance how many times to repeat." },
                    { text: "Example: sum of digits" },
                    {
                        code: c`#include <stdio.h>

int main(void) {
    int n, sum = 0;
    scanf("%d", &n);
    while (n > 0) {
        sum += n % 10; // take the last digit
        n /= 10;       // remove the last digit
    }
    printf("Sum of digits = %d\n", sum);
    return 0;
}`
                    },
                    { text: "Sample run: input `1234` → `Sum of digits = 10`" }
                ]
            },
            {
                title: "2.4 The do-while loop",
                blocks: [
                    { text: "The body runs at least once, because the condition is checked at the end. It's useful for menus." },
                    {
                        code: c`int choice;
do {
    printf("1. Start 2. Exit\nEnter choice: ");
    scanf("%d", &choice);
} while (choice != 2);`
                    },
                    {
                        table: {
                            head: ["Loop", "Condition checked", "Best for"],
                            rows: [
                                ["`for`", "Before each round", "A known number of repetitions"],
                                ["`while`", "Before each round", "Repeating until something happens"],
                                ["`do-while`", "After each round", "When the body must run at least once (menus)"]
                            ]
                        }
                    }
                ]
            },
            {
                title: "2.5 break and continue",
                blocks: [
                    {
                        list: [
                            "`break` exits the loop immediately.",
                            "`continue` skips the rest of this round and goes to the next one."
                        ]
                    },
                    {
                        code: c`for (int i = 1; i <= 10; i++) {
    if (i == 4) continue; // skip 4
    if (i == 7) break;    // stop at 7
    printf("%d ", i);
}`
                    },
                    { output: "1 2 3 5 6" }
                ]
            },
            {
                title: "2.6 Nested loops and patterns",
                blocks: [
                    { text: "A loop inside a loop. The outer loop controls the rows; the inner loop controls what is printed in each row." },
                    {
                        code: c`int n = 4;
for (int i = 1; i <= n; i++) {     // rows
    for (int j = 1; j <= i; j++) { // stars in row i
        printf("*");
    }
    printf("\n");
}`
                    },
                    { output: "*\n**\n***\n****" }
                ]
            },
            {
                title: "2.7 switch",
                blocks: [
                    { text: "Use `switch` to choose between many fixed values of one variable. It is cleaner than a long if-else ladder." },
                    {
                        code: c`#include <stdio.h>

int main(void) {
    int a, b;
    char op;
    scanf("%d %c %d", &a, &op, &b);

    switch (op) {
        case '+': printf("%d\n", a + b); break;
        case '-': printf("%d\n", a - b); break;
        case '*': printf("%d\n", a * b); break;
        case '/':
            if (b != 0) printf("%d\n", a / b);
            else printf("Error\n");
            break;
        default: printf("Invalid operator\n");
    }
    return 0;
}`
                    },
                    { text: "Sample run: input `8 * 3` → `24`" },
                    { text: "Important: without `break`, execution \"falls through\" into the next case. `switch` works only with `int` and `char` values, not with ranges or decimals." }
                ]
            }
        ],
        mistakes: [
            "Infinite loops: forgetting to update the loop variable, for example missing `n /= 10` in a while loop.",
            "Off-by-one errors: using `i < n` when you meant `i <= n`, or the other way round.",
            "Writing `for (i = 0; i < n; i++);` with a semicolon at the end, which makes the loop body empty.",
            "Forgetting `break` in a `switch` case."
        ],
        selfCheck: [
            "How many times does `for (int i = 0; i < 10; i += 2)` run?",
            "When would you choose `do-while` over `while`?",
            "What is the difference between `break` and `continue`?",
            "Write a program that prints the multiplication table of a number from 1 to 10."
        ]
    },
    {
        slug: "day-3",
        title: "Day 3: Functions and Recursion",
        phase: phase1,
        sections: [
            {
                title: "3.1 What is a function?",
                blocks: [
                    { text: "A function is a named block of code that does one job. You write it once and call it whenever you need it. Functions make programs shorter, easier to read and easier to test. `printf` and `scanf` are functions too." }
                ]
            },
            {
                title: "3.2 Declaring, defining and calling a function",
                blocks: [
                    {
                        code: c`#include <stdio.h>

int add(int a, int b);      // 1. declaration (prototype)

int main(void) {
    int result = add(5, 3); // 3. call
    printf("Sum = %d\n", result);
    return 0;
}

int add(int a, int b) {     // 2. definition
    return a + b;
}`
                    },
                    { output: "Sum = 8" },
                    {
                        list: [
                            "Return type (`int`): the type of value the function sends back. Use `void` if it returns nothing.",
                            "Parameters (`int a, int b`): the inputs the function receives.",
                            "`return`: sends the value back and ends the function."
                        ]
                    }
                ]
            },
            {
                title: "3.3 Call by value",
                blocks: [
                    { text: "In C, a function receives a copy of each argument. Changing the copy does not change the original variable." },
                    {
                        code: c`void change(int x) {
    x = 100;           // changes only the copy
}

int main(void) {
    int n = 5;
    change(n);
    printf("%d\n", n); // still prints 5
    return 0;
}`
                    },
                    { text: "On Day 5 you'll learn how pointers let a function change the original variable." }
                ]
            },
            {
                title: "3.4 Scope of variables",
                blocks: [
                    {
                        list: [
                            "Local variable: declared inside a function; exists only inside that function.",
                            "Global variable: declared outside all functions; every function can use it. Avoid globals where you can, because any function can change them and bugs become hard to find.",
                            "`static` local variable: keeps its value between calls."
                        ]
                    },
                    {
                        code: c`void counter(void) {
    static int count = 0; // set to 0 only once
    count++;
    printf("%d ", count);
}
// calling counter() three times prints: 1 2 3`
                    }
                ]
            },
            {
                title: "3.5 Recursion",
                blocks: [
                    { text: "A recursive function calls itself to solve a smaller version of the same problem. Every recursive function needs:" },
                    {
                        steps: [
                            "A base case that stops the recursion.",
                            "A recursive case that moves closer to the base case."
                        ]
                    },
                    { text: "Example: factorial (5! = 5 × 4 × 3 × 2 × 1 = 120)" },
                    {
                        code: c`int factorial(int n) {
    if (n <= 1) return 1;        // base case
    return n * factorial(n - 1); // recursive case
}`
                    },
                    {
                        label: "How factorial(4) runs",
                        output: "factorial(4) = 4 * factorial(3)\n             = 4 * 3 * factorial(2)\n             = 4 * 3 * 2 * factorial(1)\n             = 4 * 3 * 2 * 1\n             = 24"
                    },
                    { text: "Each call waits on the call stack until the call below it returns." },
                    { text: "Example: Fibonacci (0, 1, 1, 2, 3, 5, 8, ...)" },
                    {
                        code: c`int fib(int n) {
    if (n == 0) return 0;
    if (n == 1) return 1;
    return fib(n - 1) + fib(n - 2);
}`
                    },
                    { text: "This version is simple but slow for large `n`, because it calculates the same values again and again. A loop is much faster here." }
                ]
            },
            {
                title: "3.6 Recursion vs loops",
                blocks: [
                    {
                        table: {
                            head: ["", "Recursion", "Loop"],
                            rows: [
                                ["Code", "Often shorter and closer to the maths", "Can be longer"],
                                ["Memory", "Uses the call stack for every call", "Uses very little extra memory"],
                                ["Speed", "Usually slower", "Usually faster"],
                                ["Best for", "Trees, Tower of Hanoi, divide-and-conquer", "Simple repetition"]
                            ]
                        }
                    }
                ]
            }
        ],
        mistakes: [
            "No base case, or a base case that is never reached: the program crashes with a stack overflow.",
            "Forgetting to `return` a value from a non-void function.",
            "Calling a function before declaring it, without a prototype at the top.",
            "Expecting a function to change a variable passed by value."
        ],
        selfCheck: [
            "What are the three parts of using a function?",
            "Why doesn't `change(n)` in 3.3 change `n`?",
            "What happens if a recursive function has no base case?",
            "Write a recursive function that returns the sum of numbers from 1 to n."
        ]
    },
    {
        slug: "day-4",
        title: "Day 4: Arrays and Strings",
        phase: phase1,
        sections: [
            {
                title: "4.1 What is an array?",
                blocks: [
                    { text: "An array stores many values of the same type in one variable, one after another in memory. Each value is reached by its index, which starts at 0." },
                    {
                        code: c`int marks[5] = {78, 92, 65, 88, 70};
// index:        0   1   2   3   4

printf("%d\n", marks[1]); // prints 92
marks[2] = 80;            // changes 65 to 80`
                    },
                    { text: "An array of size `n` has valid indexes `0` to `n - 1`." }
                ]
            },
            {
                title: "4.2 Reading and processing an array",
                blocks: [
                    { text: "Example: find the sum, maximum and average" },
                    {
                        code: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }

    int sum = 0, max = a[0];
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (a[i] > max) max = a[i];
    }
    printf("Sum = %d, Max = %d, Average = %.2f\n", sum, max, (float)sum / n);
    return 0;
}`
                    },
                    { text: "Sample run: input `5` then `4 9 1 7 3` → `Sum = 24, Max = 9, Average = 4.80`" }
                ]
            },
            {
                title: "4.3 Passing an array to a function",
                blocks: [
                    { text: "When you pass an array, the function works on the original array, not a copy. Always pass the size too." },
                    {
                        code: c`void printArray(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}`
                    }
                ]
            },
            {
                title: "4.4 Two-dimensional arrays",
                blocks: [
                    { text: "A 2D array is a table with rows and columns, like a matrix." },
                    {
                        code: c`int m[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};

for (int i = 0; i < 2; i++) {     // rows
    for (int j = 0; j < 3; j++) { // columns
        printf("%d ", m[i][j]);
    }
    printf("\n");
}`
                    },
                    { output: "1 2 3\n4 5 6" }
                ]
            },
            {
                title: "4.5 Strings",
                blocks: [
                    { text: "C has no separate string type. A string is a `char` array that ends with the null character `'\\0'`, which marks where the text stops." },
                    {
                        code: c`char name[10] = "Ravi";
// memory: 'R' 'a' 'v' 'i' '\0' ...`
                    },
                    { text: "`\"Ravi\"` has 4 letters but needs 5 bytes, because of `'\\0'`. Always make the array at least one bigger than the longest text." },
                    { text: "Reading strings:" },
                    {
                        code: c`char word[50], line[100];
scanf("%49s", word);              // reads one word (stops at a space), no & needed
fgets(line, sizeof(line), stdin); // reads a full line, including spaces`
                    },
                    { text: "`fgets` also stores the Enter key (`'\\n'`) at the end of the line. Remove it if needed. If you use `scanf` and then `fgets`, the leftover Enter key can make `fgets` read an empty line." }
                ]
            },
            {
                title: "4.6 Useful string functions",
                blocks: [
                    { text: "Add `#include <string.h>` to use these." },
                    {
                        table: {
                            head: ["Function", "What it does", "Example"],
                            rows: [
                                ["`strlen(s)`", "Length, not counting `'\\0'`", "`strlen(\"hello\")` gives 5"],
                                ["`strcpy(dest, src)`", "Copies `src` into `dest`", "`strcpy(a, \"hi\");`"],
                                ["`strcat(dest, src)`", "Adds `src` to the end of `dest`", "\"Good\" + \"Day\" gives \"GoodDay\""],
                                ["`strcmp(a, b)`", "Compares two strings", "0 if equal, negative if `a` comes first, positive if `b` comes first"]
                            ]
                        }
                    },
                    { text: "Example: palindrome check" },
                    {
                        code: c`#include <stdio.h>
#include <string.h>

int main(void) {
    char s[100];
    scanf("%99s", s);
    int i = 0, j = strlen(s) - 1, isPal = 1;
    while (i < j) {
        if (s[i] != s[j]) { isPal = 0; break; }
        i++;
        j--;
    }
    printf(isPal ? "YES\n" : "NO\n");
    return 0;
}`
                    },
                    { text: "Sample run: `madam` → `YES`, `hello` → `NO`" }
                ]
            }
        ],
        mistakes: [
            "Going out of bounds: using `a[n]` in an array of size `n`. C doesn't stop you; it just reads or overwrites random memory.",
            "Comparing strings with `==`. Use `strcmp(a, b) == 0`.",
            "Assigning a string with `=` after declaring it (`name = \"Ravi\";` is an error). Use `strcpy`.",
            "Making a `char` array too small to hold `'\\0'`."
        ],
        selfCheck: [
            "What are the valid indexes of `int a[8]`?",
            "How many bytes does `\"hello\"` need, and why?",
            "Why can't you compare two strings with `==`?",
            "Write a program that reverses an array in place."
        ]
    },
    {
        slug: "day-5",
        title: "Day 5: Pointers, Dynamic Memory and Structures",
        phase: phase1,
        sections: [
            {
                title: "5.1 What is a pointer?",
                blocks: [
                    { text: "Every variable lives at an address in memory. A pointer is a variable that stores an address." },
                    {
                        list: [
                            "`&x` gives the address of `x`.",
                            "`*p` gives the value at the address stored in `p` (called dereferencing)."
                        ]
                    },
                    {
                        code: c`#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = &x;        // p stores the address of x
    printf("%d\n", x);  // 10
    printf("%d\n", *p); // 10 (value at that address)
    *p = 25;            // changes x through the pointer
    printf("%d\n", x);  // 25
    return 0;
}`
                    },
                    { text: "Picture it like this: `x` is a house with the value 10 inside. `p` is a note with the house's address written on it. `*p` means \"go to that address and look inside\"." },
                    { text: "If a pointer doesn't point anywhere yet, set it to `NULL`: `int *p = NULL;`" }
                ]
            },
            {
                title: "5.2 Pointers and functions: call by reference",
                blocks: [
                    { text: "On Day 3, `change(n)` couldn't change `n`. If you pass the address instead, the function can change the original." },
                    {
                        code: c`void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 5, y = 9;
    swap(&x, &y);
    printf("x = %d, y = %d\n", x, y); // x = 9, y = 5
    return 0;
}`
                    },
                    { text: "This is also why `scanf` needs `&`: it has to store the value in your variable." }
                ]
            },
            {
                title: "5.3 Pointers and arrays",
                blocks: [
                    { text: "An array's name is the address of its first element, so `arr` is the same as `&arr[0]`. Adding 1 to a pointer moves it to the next element, not the next byte." },
                    {
                        code: c`int arr[4] = {10, 20, 30, 40};
int *p = arr;
printf("%d\n", *p);       // 10
printf("%d\n", *(p + 2)); // 30, same as arr[2]`
                    }
                ]
            },
            {
                title: "5.4 Dynamic memory: malloc and free",
                blocks: [
                    { text: "Sometimes you only know how much memory you need while the program is running. `malloc` asks for memory at run time; `free` gives it back. Add `#include <stdlib.h>`." },
                    {
                        code: c`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);

    int *arr = malloc(n * sizeof(int)); // memory for n integers
    if (arr == NULL) {                  // malloc failed
        printf("Memory not available\n");
        return 1;
    }

    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    for (int i = n - 1; i >= 0; i--) printf("%d ", arr[i]);
    printf("\n");

    free(arr);  // always give the memory back
    arr = NULL; // avoid using freed memory by mistake
    return 0;
}`
                    },
                    { text: "Sample run: input `4` then `10 20 30 40` → `40 30 20 10`" },
                    { text: "Rules for dynamic memory:" },
                    {
                        steps: [
                            "Always check whether `malloc` returned `NULL`.",
                            "Every `malloc` needs exactly one `free`. Forgetting it causes a memory leak.",
                            "Never use memory after freeing it."
                        ]
                    }
                ]
            },
            {
                title: "5.5 Structures",
                blocks: [
                    { text: "A structure groups related values of different types under one name, such as everything about one student." },
                    {
                        code: c`#include <stdio.h>

struct Student {
    char name[30];
    int roll;
    float marks;
};

int main(void) {
    struct Student s1 = {"Asha", 1, 88.5};
    printf("%s (Roll %d): %.1f\n", s1.name, s1.roll, s1.marks);
    return 0;
}`
                    },
                    { output: "Asha (Roll 1): 88.5" },
                    { text: "Use the dot operator `.` to reach a member: `s1.marks`." },
                    { text: "Array of structures: find the topper" },
                    {
                        code: c`struct Student s[3];
for (int i = 0; i < 3; i++) {
    scanf("%29s %d %f", s[i].name, &s[i].roll, &s[i].marks);
}

int top = 0;
for (int i = 1; i < 3; i++) {
    if (s[i].marks > s[top].marks) top = i;
}
printf("Topper: %s\n", s[top].name);`
                    }
                ]
            },
            {
                title: "5.6 typedef and pointers to structures",
                blocks: [
                    { text: "`typedef` gives a type a shorter name. With a pointer to a structure, use the arrow operator `->` instead of `.`." },
                    {
                        code: c`typedef struct {
    int x, y;
} Point;

Point p1 = {3, 4};
Point *ptr = &p1;
printf("%d\n", p1.x);   // 3, using the variable
printf("%d\n", ptr->y); // 4, using the pointer; same as (*ptr).y`
                    },
                    { text: "You'll use `->` all the time in Phase 2, for linked lists and trees." }
                ]
            }
        ],
        mistakes: [
            "Using a pointer that was never set (an uninitialised pointer). It points to random memory and can crash the program.",
            "Dereferencing `NULL`.",
            "Forgetting `free`, or calling `free` twice on the same memory.",
            "Mixing up `.` and `->`: use `.` with a structure variable, `->` with a pointer to a structure."
        ],
        selfCheck: [
            "If `int x = 7; int *p = &x;`, what do `p`, `*p` and `&x` give?",
            "Why does `swap` need pointers to work?",
            "What is a memory leak, and how do you avoid one?",
            "Write a structure `Book` with title, author and price, read 3 books and print the cheapest one."
        ],
        next: "Phase 2 starts on Day 6 with time complexity and searching. Make sure you are comfortable with pointers and structures before then, because linked lists, stacks and trees are built from them."
    }
]

let practice = { ...phase1Practice, ...phase2Practice }

export let bootcampDays = [dayZero, ...phase1Days, ...phase2Days, ...phase3Days]
    .map(day => ({ ...day, ...practice[day.slug] }))
