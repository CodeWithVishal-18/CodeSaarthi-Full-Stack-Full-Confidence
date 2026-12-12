// Days 13-15. The data format is described in bootcampData.js.
let c = String.raw

let phase3 = "Phase 3: Team Project"

export let phase3Days = [
    {
        slug: "day-13",
        title: "Day 13: Plan and Start",
        phase: phase3,
        sections: [
            {
                title: "Project rules",
                blocks: [
                    { text: "In Phase 3 you build one small but complete program in C, in a team of 2 or 3. These notes walk you through it day by day." },
                    { text: "Your project must:" },
                    {
                        list: [
                            "be written in C and run from the terminal with a menu",
                            "use at least one data structure from Phase 2 (linked list, stack, queue, hashing, BST or graph)",
                            "save its data to a file, so nothing is lost when the program closes",
                            "be on GitHub with a README by the end of Day 15"
                        ]
                    },
                    { text: "Every team member must write some of the code and be able to explain their part during the demo." },
                    {
                        table: {
                            head: ["Day", "Goal by the end of the day"],
                            rows: [
                                ["13", "Project chosen, plan written, GitHub repo set up, first features started"],
                                ["14", "All main features working and tested"],
                                ["15", "README written, code on GitHub, 5-minute demo given"]
                            ]
                        }
                    },
                    { text: "You still solve 2 CodeChef problems a day during these three days." },
                    { text: "Keep it small. A small project that works completely is far better than a big one that crashes. Finish the must-have features first; add extras only if time is left." }
                ]
            },
            {
                title: "13.1 Form your team and choose a project",
                blocks: [
                    { text: "Pick a project from the Appendix, or suggest your own and get the trainer's approval. Choose one where everyone in the team understands the main data structure." }
                ]
            },
            {
                title: "13.2 Write a one-page plan",
                blocks: [
                    { text: "Before writing any code, spend about 45 minutes on paper answering these questions:" },
                    {
                        steps: [
                            "What does the program do? One sentence. Example: \"A contact book that stores names and phone numbers and finds a contact instantly by name.\"",
                            "What are the must-have features? Usually 4 to 6 menu options: add, view all, search, delete, save, exit.",
                            "What are the nice-to-have features? Only if time is left, such as sorting or editing.",
                            "Which data structure, and why? Example: \"Hashing, because search by name must be fast.\"",
                            "What does one record look like? Write the `struct`.",
                            "What functions do we need, and who writes each one?"
                        ]
                    },
                    { text: "Example function list:" },
                    {
                        table: {
                            head: ["Function", "What it does", "Owner"],
                            rows: [
                                ["`addContact()`", "Reads a name and number, inserts into the hash table", "Student A"],
                                ["`searchContact()`", "Finds a contact by name", "Student A"],
                                ["`deleteContact()`", "Removes a contact", "Student B"],
                                ["`displayAll()`", "Prints every contact", "Student B"],
                                ["`saveToFile()` / `loadFromFile()`", "Saves and loads data", "Student C"],
                                ["`main()`", "Menu loop", "Everyone together"]
                            ]
                        }
                    }
                ]
            },
            {
                title: "13.3 Project structure: splitting code into files",
                blocks: [
                    { text: "When several people work on one program, put the code into separate files." },
                    {
                        label: "",
                        output: "contact-book/\n├── main.c         menu and main()\n├── contact.h      struct and function declarations\n├── contact.c      function definitions\n├── contacts.txt   saved data (created by the program)\n└── README.md"
                    },
                    { text: "`contact.h` (the header file):" },
                    {
                        code: c`#ifndef CONTACT_H // header guard: stops the file being included twice
#define CONTACT_H

typedef struct Contact {
    char name[30];
    char phone[15];
    struct Contact *next;
} Contact;

void addContact(void);
void searchContact(void);
void deleteContact(void);
void displayAll(void);
void saveToFile(const char *filename);
void loadFromFile(const char *filename);

#endif`
                    },
                    { text: "Then write `#include \"contact.h\"` at the top of both `main.c` and `contact.c`. Use quotes for your own headers and `< >` for library headers." },
                    { text: "Compile all the files together:" },
                    { code: "gcc -Wall main.c contact.c -o contactbook\n./contactbook" }
                ]
            },
            {
                title: "13.4 Saving and loading data with files",
                blocks: [
                    { text: "Without files, all data is lost when the program closes." },
                    {
                        table: {
                            head: ["Function", "Use"],
                            rows: [
                                ["`fopen(\"file.txt\", \"w\")`", "Open for writing (creates or empties the file)"],
                                ["`fopen(\"file.txt\", \"r\")`", "Open for reading"],
                                ["`fopen(\"file.txt\", \"a\")`", "Open for adding to the end"],
                                ["`fprintf(fp, ...)`", "Write to the file, like `printf`"],
                                ["`fscanf(fp, ...)`", "Read from the file, like `scanf`"],
                                ["`fclose(fp)`", "Close the file when done"]
                            ]
                        }
                    },
                    { text: "Example: save and load an array of records" },
                    {
                        code: c`#include <stdio.h>

typedef struct {
    char name[30];
    int marks;
} Student;

void saveStudents(Student s[], int n) {
    FILE *fp = fopen("students.txt", "w");
    if (fp == NULL) { printf("Cannot open file\n"); return; }
    for (int i = 0; i < n; i++) {
        fprintf(fp, "%s %d\n", s[i].name, s[i].marks);
    }
    fclose(fp);
}

int loadStudents(Student s[], int max) {
    FILE *fp = fopen("students.txt", "r");
    if (fp == NULL) return 0; // no file yet: start empty
    int n = 0;
    while (n < max && fscanf(fp, "%29s %d", s[n].name, &s[n].marks) == 2) {
        n++;
    }
    fclose(fp);
    return n;                 // number of records loaded
}`
                    },
                    { text: "Call `load...()` at the start of `main` and `save...()` before the program exits. Names are stored as single words here; use underscores (`Ravi_Kumar`) to keep it simple." }
                ]
            },
            {
                title: "13.5 Set up GitHub",
                blocks: [
                    { text: "One person creates the repository on GitHub and adds the others as collaborators. Then everyone runs:" },
                    { code: "git clone https://github.com/<username>/<repo-name>.git\ncd <repo-name>" },
                    { text: "Daily Git routine:" },
                    {
                        code: `git pull                           # 1. get your teammates' latest code first
# ... write and test your code ...
git add contact.c                  # 2. stage the files you changed
git commit -m "Add search by name" # 3. save a snapshot with a clear message
git push                           # 4. upload it`
                    },
                    { text: "Avoiding conflicts: each person works mainly in their own functions or files, always `git pull` before you start and before you push, and commit small changes often." }
                ]
            }
        ],
        checklist: [
            "Team formed and project chosen",
            "One-page plan written: features, data structure, `struct`, function list with owners",
            "GitHub repo created; everyone has cloned it",
            "Header file and empty menu in `main.c` pushed",
            "At least one feature (usually \"add\") working"
        ],
        appendix: {
            title: "Appendix: Project Ideas",
            intro: "Each idea lists its main data structure and features. Finish all the must-have features before starting the extras.",
            sections: [
                {
                    title: "1. Library management system",
                    blocks: [
                        { text: "Data structure: linked list of books" },
                        {
                            list: [
                                "Must-have: add a book, display all books, search by title, issue a book, return a book, save to file",
                                "Extras: sort books by title, show only books that are issued"
                            ]
                        }
                    ]
                },
                {
                    title: "2. Student record system with fast search",
                    blocks: [
                        { text: "Data structure: binary search tree (keyed by roll number)" },
                        {
                            list: [
                                "Must-have: add a student, search by roll number, display all in roll-number order (inorder traversal), delete a student, save to file",
                                "Extras: show the topper, show students below a cut-off"
                            ]
                        }
                    ]
                },
                {
                    title: "3. Contact book",
                    blocks: [
                        { text: "Data structure: hash table with chaining (keyed by name)" },
                        {
                            list: [
                                "Must-have: add, search by name, delete, display all, save to file",
                                "Extras: edit a phone number, warn about duplicate names"
                            ]
                        }
                    ]
                },
                {
                    title: "4. Bank token queue system",
                    blocks: [
                        { text: "Data structure: queue" },
                        {
                            list: [
                                "Must-have: issue a token to a new customer, call the next customer, show the waiting list, show how many are waiting, save the queue to file",
                                "Extras: a separate priority queue for senior citizens"
                            ]
                        }
                    ]
                },
                {
                    title: "5. Text editor with undo",
                    blocks: [
                        { text: "Data structures: linked list of lines, and a stack of past actions" },
                        {
                            list: [
                                "Must-have: add a line, delete the last line, display the text, undo the last action, save to file",
                                "Extras: redo (using a second stack), search for a word"
                            ]
                        }
                    ]
                },
                {
                    title: "6. Simple route finder",
                    blocks: [
                        { text: "Data structure: graph (adjacency matrix) with BFS" },
                        {
                            list: [
                                "Must-have: add places and the roads between them, show all places, check whether two places are connected, find the route with the fewest stops (BFS), save the map to file",
                                "Extras: show all places reachable from a starting point"
                            ]
                        }
                    ]
                }
            ]
        }
    },
    {
        slug: "day-14",
        title: "Day 14: Build, Test and Fix",
        phase: phase3,
        sections: [
            {
                title: "14.1 Start with a 10-minute team check-in",
                blocks: [
                    { text: "Each person answers three questions:" },
                    {
                        steps: [
                            "What did I finish yesterday?",
                            "What will I finish today?",
                            "Is anything blocking me?"
                        ]
                    },
                    { text: "This is how real software teams start their day (it's called a standup)." }
                ]
            },
            {
                title: "14.2 The menu: main.c template",
                blocks: [
                    { text: "Every project uses the same pattern: load the data, show a menu in a loop, save before exiting." },
                    {
                        code: c`#include <stdio.h>
#include "contact.h"

int main(void) {
    loadFromFile("contacts.txt");
    int choice;

    do {
        printf("\n--- Contact Book ---\n");
        printf("1. Add contact\n2. Search contact\n3. Delete contact\n");
        printf("4. Display all\n5. Save and exit\n");
        printf("Enter choice: ");

        if (scanf("%d", &choice) != 1) {   // user typed letters
            while (getchar() != '\n');     // clear the bad input
            choice = 0;
        }

        switch (choice) {
            case 1: addContact(); break;
            case 2: searchContact(); break;
            case 3: deleteContact(); break;
            case 4: displayAll(); break;
            case 5: saveToFile("contacts.txt"); printf("Saved. Bye!\n"); break;
            default: printf("Invalid choice, try again.\n");
        }
    } while (choice != 5);

    return 0;
}`
                    }
                ]
            },
            {
                title: "14.3 Build one feature at a time",
                blocks: [
                    { text: "Don't write all the code and then compile. Work in small steps:" },
                    {
                        steps: [
                            "Write one function.",
                            "Compile with `gcc -Wall` and fix every warning.",
                            "Test it with a few inputs.",
                            "Commit and push.",
                            "Move on to the next function."
                        ]
                    }
                ]
            },
            {
                title: "14.4 Test like a user who makes mistakes",
                blocks: [
                    { text: "For every feature, try these cases before calling it done:" },
                    {
                        table: {
                            head: ["Test", "Example"],
                            rows: [
                                ["Normal input", "Add a contact, then search for it"],
                                ["Empty data", "Search or display when nothing has been added"],
                                ["Not found", "Search or delete something that doesn't exist"],
                                ["Duplicates", "Add the same name twice"],
                                ["Wrong input type", "Type letters when a number is expected"],
                                ["Restart", "Add data, exit, run again: is the data still there?"]
                            ]
                        }
                    },
                    { text: "Write down each test and its result in a simple table. It's useful for your demo." }
                ]
            },
            {
                title: "14.5 Debugging tips",
                blocks: [
                    {
                        list: [
                            "Read the first error first. Later compiler errors are often caused by the first one.",
                            "Print to see what's happening: add `printf(\"DEBUG: i=%d\\n\", i);` lines, and remove them when fixed.",
                            "Use GDB for crashes. Compile with `-g`, then:"
                        ]
                    },
                    { code: "gcc -Wall -g main.c contact.c -o contactbook\ngdb ./contactbook" },
                    {
                        table: {
                            head: ["GDB command", "What it does"],
                            rows: [
                                ["`run`", "Start the program"],
                                ["`bt`", "After a crash, show which function and line it crashed in"],
                                ["`break addContact`", "Pause when `addContact` is called"],
                                ["`next`", "Run the next line"],
                                ["`print name`", "Show the value of a variable"],
                                ["`quit`", "Exit GDB"]
                            ]
                        }
                    },
                    { text: "Segmentation fault? Most often one of: a `NULL` pointer, an array index out of range, a missing `&` in `scanf`, or using memory after `free`." }
                ]
            },
            {
                title: "14.6 AI code review",
                blocks: [
                    { text: "Once a feature works, ask AI to review it. Use prompts like these:" },
                    {
                        list: [
                            "\"Review this C function for bugs, memory leaks and edge cases I missed. List the problems; don't rewrite the code.\"",
                            "\"What happens in this function if the list is empty?\"",
                            "\"Explain this compiler warning in simple words.\""
                        ]
                    },
                    { text: "Fix the problems yourself. Don't paste in code from AI that you can't explain: you will be asked about your code in the demo." }
                ]
            }
        ],
        checklist: [
            "Team check-in done",
            "All must-have features working",
            "Data saves to a file and loads again after restarting",
            "Every test in 14.4 tried",
            "No compiler warnings with `-Wall`",
            "AI review done and problems fixed",
            "Everything pushed to GitHub"
        ]
    },
    {
        slug: "day-15",
        title: "Day 15: README, Demo and Evaluation",
        phase: phase3,
        sections: [
            {
                title: "15.1 Final clean-up (first 1.5 hours)",
                blocks: [
                    {
                        list: [
                            "Remove debug `printf` lines and unused code.",
                            "Make sure every function has a one-line comment explaining what it does.",
                            "Use clear names: `searchContact`, not `f2`.",
                            "Free all memory before the program exits.",
                            "Run the full test table from 14.4 one last time."
                        ]
                    }
                ]
            },
            {
                title: "15.2 Write the README",
                blocks: [
                    { text: "The README is the first thing anyone sees on your GitHub repo, including future recruiters. Create a file named `README.md` and fill in this template:" },
                    {
                        code: `# Contact Book in C

A terminal app to add, search and delete contacts. It uses a hash table
so searching by name is fast, and it saves contacts to a file.

## Features
- Add, search, delete and display contacts
- Data is saved to contacts.txt and loaded on start

## Data structures used
- Hash table with chaining: fast search by name

## How to run
gcc -Wall main.c contact.c -o contactbook
./contactbook

## Screenshots
(add 1-2 screenshots of the menu and a search)

## Team
- Student A: add and search
- Student B: delete and display
- Student C: file saving and loading`
                    }
                ]
            },
            {
                title: "15.3 Prepare the 5-minute demo",
                blocks: [
                    {
                        table: {
                            head: ["Time", "What to show", "Who"],
                            rows: [
                                ["0:00–0:30", "Project name and the problem it solves, in one sentence", "Student A"],
                                ["0:30–1:30", "Which data structure you used and why", "Student B"],
                                ["1:30–3:30", "Live demo: add data, search, delete, exit and reopen to show data was saved", "Everyone, one feature each"],
                                ["3:30–4:30", "One interesting piece of code, or a bug you fixed and how", "Student C"],
                                ["4:30–5:00", "What you would add with more time", "Anyone"]
                            ]
                        }
                    },
                    { text: "Practise the demo at least once. Run the program before you present, so you know it works on that computer." }
                ]
            },
            {
                title: "15.4 Be ready for these questions",
                blocks: [
                    {
                        list: [
                            "Why did you choose this data structure? What would change if you used an array instead?",
                            "What is the time complexity of your search?",
                            "What happens if the user enters invalid input?",
                            "Walk us through the function you wrote, line by line.",
                            "What was the hardest bug, and how did you find it?"
                        ]
                    }
                ]
            },
            {
                title: "15.5 How your project is marked (40 marks)",
                blocks: [
                    {
                        table: {
                            head: ["Criteria", "Marks"],
                            rows: [
                                ["All must-have features work", "12"],
                                ["Correct use of a Phase 2 data structure", "10"],
                                ["Code quality: readable, commented, no warnings, memory freed", "6"],
                                ["README and GitHub (clear commits from every member)", "4"],
                                ["Demo and Q&A (every member explains their own part)", "8"]
                            ]
                        }
                    }
                ]
            },
            {
                title: "15.6 After the bootcamp",
                blocks: [
                    {
                        list: [
                            "Pin the project repo on your GitHub profile.",
                            "Add the project to your resume: one line on what it does and which data structure it uses.",
                            "Post about it on LinkedIn with a screenshot or a short screen recording."
                        ]
                    }
                ]
            }
        ],
        checklist: [
            "Code cleaned up and final version pushed",
            "README with features, data structures, how to run, screenshots and team roles",
            "Demo practised once",
            "Every member can explain their own code",
            "Demo given"
        ]
    }
]
