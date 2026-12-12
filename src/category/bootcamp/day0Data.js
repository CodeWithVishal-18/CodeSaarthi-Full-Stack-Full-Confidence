// Day 0: setup guide for complete beginners. The data format is described in bootcampData.js.
let c = String.raw

export let dayZero = {
    slug: "day-0",
    title: "Day 0: Getting Started",
    phase: "Before you begin",
    intro: "Never written a program before? Start here. By the end of this page you will have the tools installed and your first C program running. Take your time: you only do this once.",
    sections: [
        {
            title: "0.1 What you need",
            blocks: [
                {
                    table: {
                        head: ["Tool", "What it is for"],
                        rows: [
                            ["A text editor (VS Code)", "Where you write your code"],
                            ["A compiler (`gcc`)", "Turns your code into a program the computer can run"],
                            ["A terminal", "A window where you type commands, such as \"compile this file\""]
                        ]
                    }
                },
                { text: "Can't install anything right now? Use an online compiler such as OnlineGDB (`onlinegdb.com`) and choose C as the language. You can do Days 1 to 12 there and install the tools later." }
            ]
        },
        {
            title: "0.2 Install the compiler",
            blocks: [
                { text: "Windows:" },
                {
                    steps: [
                        "Download the MSYS2 installer from `msys2.org` and run it. Keep the default folder, `C:\\msys64`.",
                        "Open \"MSYS2 UCRT64\" from the Start menu and run the command below. Press Enter to choose everything, then type `Y` to confirm.",
                        "Open the Start menu, search for \"Edit environment variables for your account\" and open it.",
                        "Select `Path`, click Edit, then New, and add `C:\\msys64\\ucrt64\\bin`. Click OK on every window."
                    ]
                },
                { code: "pacman -S --needed base-devel mingw-w64-ucrt-x86_64-toolchain" },
                { text: "`Path` is the list of folders Windows searches when you type a command. Without step 4, the terminal won't find `gcc`." },
                { text: "Mac: open Terminal and run:" },
                { code: "xcode-select --install" },
                { text: "Linux (Ubuntu or Debian): open a terminal and run:" },
                { code: "sudo apt update\nsudo apt install build-essential gdb" },
                { text: "Now check that it worked. Open a new terminal (on Windows, PowerShell) and run:" },
                { code: "gcc --version" },
                { text: "If you see a version number, you are ready. If you see \"not recognized\" or \"command not found\", close every terminal and open a new one. On Windows, also check the `Path` step again." }
            ]
        },
        {
            title: "0.3 Install VS Code",
            blocks: [
                {
                    steps: [
                        "Download VS Code from `code.visualstudio.com` and install it.",
                        "Open it, click the Extensions icon on the left and search for \"C/C++\". Install the one by Microsoft.",
                        "Create a folder for the bootcamp, for example `c-bootcamp`. In VS Code choose File → Open Folder and select it.",
                        "Turn on File → Auto Save. Forgetting to save is the most common reason a change \"doesn't work\"."
                    ]
                }
            ]
        },
        {
            title: "0.4 Write and run your first program",
            blocks: [
                { text: "Step 1: in VS Code choose File → New File, name it `hello.c` and type this in. Don't copy-paste; typing it helps you learn." },
                {
                    code: c`#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}`
                },
                { text: "Step 2: open the terminal inside VS Code with Terminal → New Terminal. It opens in your bootcamp folder." },
                { text: "Step 3: compile. This creates a program called `hello` (`hello.exe` on Windows). No message means it worked." },
                { code: "gcc -Wall hello.c -o hello" },
                { text: "Step 4: run it." },
                { code: "./hello" },
                { output: "Hello, World!" },
                {
                    table: {
                        head: ["Part of the command", "Meaning"],
                        rows: [
                            ["`gcc`", "Run the compiler"],
                            ["`-Wall`", "Show warnings about likely mistakes"],
                            ["`hello.c`", "The file to compile"],
                            ["`-o hello`", "Name the finished program `hello`"],
                            ["`./hello`", "Run the program called `hello` in this folder"]
                        ]
                    }
                },
                { text: "Important: every time you change the code, save and compile again before you run it. Otherwise you are still running the old program." }
            ]
        },
        {
            title: "0.5 Terminal commands you will use",
            blocks: [
                {
                    table: {
                        head: ["Command", "What it does"],
                        rows: [
                            ["`pwd`", "Shows which folder you are in"],
                            ["`ls`", "Lists the files in this folder"],
                            ["`cd day1`", "Goes into the folder `day1`"],
                            ["`cd ..`", "Goes back up one folder"],
                            ["`mkdir day1`", "Makes a new folder called `day1`"]
                        ]
                    }
                },
                { text: "Two keys save a lot of time: the Up arrow brings back your last command, and Ctrl + C stops a program that is stuck." }
            ]
        },
        {
            title: "0.6 Reading compiler errors",
            blocks: [
                { text: "Everyone gets errors, every day, even after years of coding. An error is the compiler telling you where to look:" },
                { label: "Example error", output: "hello.c:4:30: error: expected ';' before 'return'" },
                { text: "This means: file `hello.c`, line 4, position 30, and a `;` is missing. The wording can be slightly different on your computer." },
                {
                    table: {
                        head: ["Message contains", "Usual cause"],
                        rows: [
                            ["`expected ';' before ...`", "A missing semicolon, often on the line above"],
                            ["`'x' undeclared`", "You used a variable before declaring it, or spelled it differently"],
                            ["`missing terminating \" character`", "A closing quote is missing"],
                            ["`expected declaration or statement at end of input`", "A closing `}` is missing"],
                            ["`implicit declaration of function`", "A missing `#include`, or a misspelled function name"],
                            ["`format '%d' expects argument of type 'int'`", "The wrong format specifier, such as `%d` for a decimal number"],
                            ["`format '%d' expects argument of type 'int *'`", "A missing `&` in `scanf`"],
                            ["`No such file or directory`", "You are in the wrong folder, or the file name is misspelled"],
                            ["`Permission denied` (Windows)", "The old program is still running; stop it with Ctrl + C"]
                        ]
                    }
                },
                { text: "Always fix the first error, then compile again. One mistake can cause ten messages, and they often disappear together." }
            ]
        },
        {
            title: "0.7 When it compiles but gives the wrong answer",
            blocks: [
                { text: "The compiler checks your grammar, not your logic. To find a logic mistake, print the values while the program runs. You can come back to this section once you have done Day 1." },
                {
                    code: c`#include <stdio.h>

int main(void) {
    int a = 7, b = 2;
    float avg = (a + b) / 2;
    printf("DEBUG: a=%d b=%d avg=%f\n", a, b, avg);
    return 0;
}`
                },
                { output: "DEBUG: a=7 b=2 avg=4.000000" },
                { text: "`a` and `b` are right but `avg` should be 4.5, so the mistake is in the line that calculates `avg`. (Both numbers are `int`, so the decimal part was dropped. Dividing by `2.0` fixes it.)" },
                {
                    table: {
                        head: ["What you see", "What to check"],
                        rows: [
                            ["The program never stops", "Press Ctrl + C. It is either waiting for your input or stuck in a loop"],
                            ["Strange huge numbers", "A variable that was never given a value"],
                            ["The program stops suddenly or says \"Segmentation fault\"", "A missing `&` in `scanf`, an array index out of range, or a bad pointer"],
                            ["Nothing changed after your edit", "You forgot to save or to compile again"]
                        ]
                    }
                }
            ]
        },
        {
            title: "0.8 How to study each day",
            blocks: [
                {
                    steps: [
                        "Read one topic. Don't read the whole day at once.",
                        "Type the example, run it, then change something and guess the result before running it again.",
                        "Do the self-check without looking back at the notes, then open the answers.",
                        "Solve the practice problems. Try each one for at least 15 minutes, then open the hint, and only then the solution.",
                        "If you needed the solution, close it and write the program again from memory."
                    ]
                },
                { text: "Finding it hard is normal. Days 3 and 5 (recursion and pointers) confuse almost everyone the first time. If a day takes you two days, take two days." }
            ]
        }
    ],
    mistakes: [
        "Naming the file `hello.txt` or `hello.c.txt` instead of `hello.c`.",
        "Running the program without compiling again after a change.",
        "Writing `Main` or `Printf`: C is case-sensitive, so it must be `main` and `printf`.",
        "Using curly quotes `“ ”` pasted from a document or website instead of straight quotes `\" \"`."
    ],
    selfCheck: [
        "What does the compiler do?",
        "You changed your code but the output is the same as before. What did you probably forget?",
        "What does `hello.c:6:5: error: 'x' undeclared` tell you?",
        "Change `hello.c` so that it prints your name on one line and your city on the next."
    ],
    answers: [
        [{ text: "It checks your code for errors and turns it into machine code: a program the computer can run." }],
        [{ text: "To save the file, or to compile it again before running it." }],
        [{ text: "In the file `hello.c`, at line 6, position 5, the name `x` is used but was never declared. Declare it, or check the spelling." }],
        [{
            code: c`#include <stdio.h>

int main(void) {
    printf("Asha\n");
    printf("Pune\n");
    return 0;
}`
        }]
    ],
    checklist: [
        "`gcc --version` shows a version number",
        "VS Code is installed and opens your bootcamp folder",
        "`hello.c` compiles and prints `Hello, World!`",
        "You removed a semicolon on purpose, read the error and fixed it"
    ],
    next: "Day 1 explains every line of the program you just ran."
}
