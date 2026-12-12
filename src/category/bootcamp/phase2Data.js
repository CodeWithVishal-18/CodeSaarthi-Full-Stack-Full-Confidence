// Days 6-12. The data format is described in bootcampData.js.
let c = String.raw

let phase2 = "Phase 2: DSA with AI"

export let phase2Days = [
    {
        slug: "day-6",
        title: "Day 6: Time Complexity and Searching",
        phase: phase2,
        sections: [
            {
                title: "How to use these notes",
                blocks: [
                    { text: "Phase 2 covers data structures and algorithms (DSA) in C. Each day is split into topics with notes, example code and a dry run. Each day also has:" },
                    {
                        list: [
                            "Real-world use: where this idea shows up in actual software",
                            "AI activity: one way to use AI to learn the topic better",
                            "Common mistakes and a self-check"
                        ]
                    },
                    { text: "You need Phase 1 for this: especially pointers, `malloc`, and structures with `->`." }
                ]
            },
            {
                title: "Using AI the right way",
                blocks: [
                    { text: "AI is your tutor, not your answer key. Always write the code yourself first." },
                    {
                        table: {
                            head: ["Good prompts", "Bad prompts"],
                            rows: [
                                ["\"Explain why my code gives a segmentation fault. Don't fix it.\"", "\"Write a linked list program in C.\""],
                                ["\"What is the time complexity of my code, and why?\"", "Pasting a CodeChef problem and copying the answer"],
                                ["\"Give me 5 tricky test cases for my binary search.\"", "\"Solve this for me.\""],
                                ["\"Quiz me with 3 dry-run questions on stacks.\"", ""]
                            ]
                        }
                    },
                    { text: "AI can be confidently wrong. Always run and test anything it suggests." }
                ]
            },
            {
                title: "6.1 Why time complexity?",
                blocks: [
                    { text: "Two programs can give the same answer, but one may take 1 second and the other 1 hour on big input. Time complexity tells you how the running time grows as the input size `n` grows. We write it in Big-O notation and ignore constants: `3n + 5` is just `O(n)`." },
                    {
                        table: {
                            head: ["Big-O", "Name", "Example", "n = 1,000,000 needs about"],
                            rows: [
                                ["`O(1)`", "Constant", "Accessing `a[i]`", "1 step"],
                                ["`O(log n)`", "Logarithmic", "Binary search", "20 steps"],
                                ["`O(n)`", "Linear", "One loop over the array", "1 million steps"],
                                ["`O(n log n)`", "Linearithmic", "Merge sort", "20 million steps"],
                                ["`O(n²)`", "Quadratic", "Two nested loops", "1 million million steps (too slow)"]
                            ]
                        }
                    },
                    { text: "Rule of thumb for CodeChef: a computer does roughly 10⁸ simple operations per second. If `n` is up to 10⁵, an `O(n²)` solution (10¹⁰ steps) will be too slow; you need `O(n log n)` or `O(n)`." }
                ]
            },
            {
                title: "6.2 Finding the complexity of code",
                blocks: [
                    {
                        code: c`// O(n): one loop
for (int i = 0; i < n; i++) sum++;

// O(n²): loop inside a loop
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) sum++;

// O(log n): i doubles each time
for (int i = 1; i < n; i *= 2) sum++;`
                    },
                    { text: "Count how many times the innermost line runs as `n` grows." }
                ]
            },
            {
                title: "6.3 Linear search",
                blocks: [
                    { text: "Check every element one by one. Works on any array, sorted or not. Time: `O(n)`." },
                    {
                        code: c`int linearSearch(int a[], int n, int key) {
    for (int i = 0; i < n; i++) {
        if (a[i] == key) return i; // found: return its index
    }
    return -1;                     // not found
}`
                    }
                ]
            },
            {
                title: "6.4 Binary search",
                blocks: [
                    { text: "Works only on a sorted array. Look at the middle element: if it's the key, you're done; if the key is smaller, search the left half; otherwise search the right half. Each step throws away half the array. Time: `O(log n)`." },
                    {
                        code: c`int binarySearch(int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2; // avoids overflow
        if (a[mid] == key) return mid;
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`
                    },
                    { text: "Dry run: search for 23 in `{2, 5, 8, 12, 16, 23, 38, 56, 72, 91}`" },
                    {
                        table: {
                            head: ["Step", "low", "high", "mid", "a[mid]", "Action"],
                            rows: [
                                ["1", "0", "9", "4", "16", "16 < 23, go right: `low = 5`"],
                                ["2", "5", "9", "7", "56", "56 > 23, go left: `high = 6`"],
                                ["3", "5", "6", "5", "23", "Found at index 5"]
                            ]
                        }
                    },
                    { text: "Only 3 steps instead of 6 with linear search." }
                ]
            },
            {
                title: "6.5 Variation: first occurrence",
                blocks: [
                    { text: "When the key appears many times, don't stop at the first match. Save the answer and keep searching left." },
                    {
                        code: c`int firstOccurrence(int a[], int n, int key) {
    int low = 0, high = n - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) { ans = mid; high = mid - 1; } // keep looking left
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return ans;
}`
                    },
                    { text: "For the last occurrence, change `high = mid - 1` in the match case to `low = mid + 1`." }
                ]
            }
        ],
        realWorld: "databases keep indexes sorted so they can binary-search millions of records in a few steps. `git bisect` uses the same idea to find which commit introduced a bug.",
        aiActivity: "write down the Big-O of 5 code snippets yourself, then ask AI to check your answers and explain any you got wrong.",
        mistakes: [
            "Using binary search on an unsorted array.",
            "Writing `while (low < high)` instead of `low <= high`, which misses the last element.",
            "Writing `low = mid` or `high = mid` instead of `mid + 1` / `mid - 1`, which can loop forever."
        ],
        selfCheck: [
            "What is the complexity of two nested loops that each run `n` times?",
            "Why does binary search need a sorted array?",
            "At most how many steps does binary search take for 1,000,000 elements?",
            "Modify binary search to find the last occurrence of a key."
        ]
    },
    {
        slug: "day-7",
        title: "Day 7: Sorting",
        phase: phase2,
        sections: [
            {
                title: "7.1 Why sorting matters",
                blocks: [
                    { text: "Sorted data is easier to search (binary search), to find duplicates in, and to find the smallest or largest values in. Many CodeChef problems become easy once you sort the input." }
                ]
            },
            {
                title: "7.2 Bubble sort",
                blocks: [
                    { text: "Compare neighbours and swap them if they are in the wrong order. After each pass, the largest remaining element \"bubbles\" to the end." },
                    {
                        code: c`void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break; // already sorted, stop early
    }
}`
                    },
                    { text: "Dry run on `{5, 1, 4, 2}`:" },
                    { label: "", output: "Pass 1: 1 4 2 5   (5 moved to the end)\nPass 2: 1 2 4 5   (4 in place)\nPass 3: no swaps, stop" }
                ]
            },
            {
                title: "7.3 Selection sort",
                blocks: [
                    { text: "Find the smallest element in the unsorted part and put it at the front. Repeat." },
                    {
                        code: c`void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
    }
}`
                    }
                ]
            },
            {
                title: "7.4 Insertion sort",
                blocks: [
                    { text: "Like sorting playing cards in your hand: take the next element and slide it left into its correct place." },
                    {
                        code: c`void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j]; // shift bigger elements right
            j--;
        }
        a[j + 1] = key;
    }
}`
                    },
                    { text: "Insertion sort is very fast when the array is already almost sorted." }
                ]
            },
            {
                title: "7.5 Merge sort (the idea)",
                blocks: [
                    { text: "Merge sort uses divide and conquer:" },
                    {
                        steps: [
                            "Split the array into two halves.",
                            "Sort each half (using merge sort again, recursively).",
                            "Merge the two sorted halves into one sorted array."
                        ]
                    },
                    {
                        label: "",
                        output: "[38 27 43 3]\n[38 27] [43 3]        split\n[38] [27] [43] [3]    split until size 1\n[27 38] [3 43]        merge pairs\n[3 27 38 43]          merge again"
                    },
                    { text: "It always takes `O(n log n)` time, which is much faster than the three sorts above for big inputs." }
                ]
            },
            {
                title: "7.6 Comparing the sorts",
                blocks: [
                    {
                        table: {
                            head: ["Sort", "Best case", "Worst case", "Good for"],
                            rows: [
                                ["Bubble", "`O(n)` (with the early stop)", "`O(n²)`", "Learning"],
                                ["Selection", "`O(n²)`", "`O(n²)`", "Few swaps needed"],
                                ["Insertion", "`O(n)`", "`O(n²)`", "Small or nearly sorted arrays"],
                                ["Merge", "`O(n log n)`", "`O(n log n)`", "Large arrays"]
                            ]
                        }
                    }
                ]
            },
            {
                title: "7.7 Using qsort in CodeChef",
                blocks: [
                    { text: "In contests, don't write your own sort. Use `qsort` from `<stdlib.h>`, which is fast." },
                    {
                        code: c`#include <stdlib.h>

int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y); // ascending; swap x and y for descending
}

// usage:
qsort(arr, n, sizeof(int), cmp);`
                    }
                ]
            }
        ],
        realWorld: "shopping sites sort products by price or rating; search engines sort results by relevance.",
        aiActivity: "ask AI to write a small program that fills an array with 10,000 random numbers. Use it to time your bubble sort against `qsort`, and see the difference yourself.",
        mistakes: [
            "Inner loop going to `n` instead of `n - 1 - i` in bubble sort, which reads past the array.",
            "Writing `return x - y;` in the `qsort` compare function; it can overflow for very large or negative numbers.",
            "Forgetting to swap in selection sort after finding the minimum."
        ],
        selfCheck: [
            "Which sort is fastest on an array that is already sorted?",
            "What are the three steps of merge sort?",
            "Why use `qsort` instead of bubble sort in CodeChef?",
            "Sort an array in descending order using insertion sort."
        ]
    },
    {
        slug: "day-8",
        title: "Day 8: Singly Linked List",
        phase: phase2,
        sections: [
            {
                title: "8.1 Why linked lists?",
                blocks: [
                    { text: "An array has a fixed size, and inserting in the middle means shifting every element after it. A linked list is a chain of nodes. Each node stores a value and a pointer to the next node. It grows and shrinks one node at a time, and inserting at the front is instant." },
                    { label: "", output: "head\n  |\n  v\n[10 | *]--> [20 | *]--> [30 | NULL]" },
                    {
                        table: {
                            head: ["", "Array", "Linked list"],
                            rows: [
                                ["Size", "Fixed when created", "Grows and shrinks"],
                                ["Access `i`-th element", "`O(1)`", "`O(n)`, must walk from the head"],
                                ["Insert at the front", "`O(n)`, shift everything", "`O(1)`"],
                                ["Memory", "Values only", "Values plus a pointer per node"]
                            ]
                        }
                    }
                ]
            },
            {
                title: "8.2 The node structure",
                blocks: [
                    {
                        code: c`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *createNode(int value) {
    Node *n = malloc(sizeof(Node));
    n->data = value;
    n->next = NULL;
    return n;
}`
                    }
                ]
            },
            {
                title: "8.3 Insert at the beginning and at the end",
                blocks: [
                    { text: "The functions take `Node **head` (a pointer to the head pointer) so they can change where the list starts." },
                    {
                        code: c`void insertAtBeginning(Node **head, int value) {
    Node *n = createNode(value);
    n->next = *head; // new node points to the old first node
    *head = n;       // head now points to the new node
}

void insertAtEnd(Node **head, int value) {
    Node *n = createNode(value);
    if (*head == NULL) { *head = n; return; }     // empty list
    Node *temp = *head;
    while (temp->next != NULL) temp = temp->next; // walk to the last node
    temp->next = n;
}`
                    }
                ]
            },
            {
                title: "8.4 Traverse and print",
                blocks: [
                    {
                        code: c`void printList(Node *head) {
    Node *temp = head;
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}`
                    }
                ]
            },
            {
                title: "8.5 Delete a node by value",
                blocks: [
                    {
                        code: c`void deleteValue(Node **head, int key) {
    Node *temp = *head, *prev = NULL;
    while (temp != NULL && temp->data != key) {
        prev = temp;
        temp = temp->next;
    }
    if (temp == NULL) return;             // key not found
    if (prev == NULL) *head = temp->next; // deleting the first node
    else prev->next = temp->next;         // skip over the node
    free(temp);
}`
                    }
                ]
            },
            {
                title: "8.6 Reverse the list",
                blocks: [
                    { text: "Walk through the list and turn every arrow around. Keep three pointers: `prev`, `curr` and `next`." },
                    {
                        code: c`void reverse(Node **head) {
    Node *prev = NULL, *curr = *head, *next = NULL;
    while (curr != NULL) {
        next = curr->next; // save the rest of the list
        curr->next = prev; // turn the arrow around
        prev = curr;
        curr = next;
    }
    *head = prev;
}`
                    },
                    { text: "Putting it together:" },
                    {
                        code: c`int main(void) {
    Node *head = NULL;
    insertAtEnd(&head, 10);
    insertAtEnd(&head, 20);
    insertAtEnd(&head, 30);
    insertAtBeginning(&head, 5);
    printList(head); // 5 -> 10 -> 20 -> 30 -> NULL
    deleteValue(&head, 20);
    printList(head); // 5 -> 10 -> 30 -> NULL
    reverse(&head);
    printList(head); // 30 -> 10 -> 5 -> NULL
    return 0;
}`
                    },
                    { text: "Draw it! For every linked list problem, draw boxes and arrows on paper before you code. Most linked list bugs come from changing a pointer in the wrong order." }
                ]
            }
        ],
        realWorld: "browser back/forward history, music playlists (next song), and memory managers inside the operating system.",
        aiActivity: "when your program crashes with a segmentation fault, paste the code and the error and ask: \"Explain which line could cause this and why. Don't fix it.\"",
        mistakes: [
            "Accessing `temp->next` when `temp` is `NULL`: always check for `NULL` first.",
            "Losing the rest of the list by changing `curr->next` before saving it.",
            "Forgetting to update `head` when inserting or deleting at the front.",
            "Not calling `free` on deleted nodes."
        ],
        selfCheck: [
            "Why is inserting at the front `O(1)` for a linked list but `O(n)` for an array?",
            "Why do the insert functions take `Node **head` and not `Node *head`?",
            "What happens if you reverse a list without saving `next` first?",
            "Write a function that counts the nodes in a list."
        ]
    },
    {
        slug: "day-9",
        title: "Day 9: Stacks and Queues",
        phase: phase2,
        sections: [
            {
                title: "9.1 Stack: last in, first out (LIFO)",
                blocks: [
                    { text: "A stack is like a pile of plates: you add to the top and take from the top. The last item pushed is the first one popped." },
                    {
                        table: {
                            head: ["Operation", "What it does", "Time"],
                            rows: [
                                ["`push(x)`", "Add `x` on top", "`O(1)`"],
                                ["`pop()`", "Remove and return the top item", "`O(1)`"],
                                ["`peek()`", "Look at the top item without removing it", "`O(1)`"],
                                ["`isEmpty()`", "Check whether the stack is empty", "`O(1)`"]
                            ]
                        }
                    }
                ]
            },
            {
                title: "9.2 Stack using an array",
                blocks: [
                    {
                        code: c`#include <stdio.h>
#define MAX 100

int stack[MAX];
int top = -1; // -1 means empty

void push(int x) {
    if (top == MAX - 1) { printf("Stack Overflow\n"); return; }
    stack[++top] = x;
}

int pop(void) {
    if (top == -1) { printf("Stack Underflow\n"); return -1; }
    return stack[top--];
}

int peek(void) {
    return (top == -1) ? -1 : stack[top];
}

int isEmpty(void) {
    return top == -1;
}`
                    }
                ]
            },
            {
                title: "9.3 Application: balanced brackets",
                blocks: [
                    { text: "Check whether every `(`, `{` and `[` has a matching closing bracket in the right order. Push opening brackets; when you see a closing bracket, pop and check that it matches." },
                    {
                        code: c`#include <stdio.h>
#include <string.h>

int isBalanced(char *s) {
    char st[100];
    int t = -1;
    for (int i = 0; s[i] != '\0'; i++) {
        char c = s[i];
        if (c == '(' || c == '{' || c == '[') {
            st[++t] = c;
        } else if (c == ')' || c == '}' || c == ']') {
            if (t == -1) return 0; // nothing to match
            char open = st[t--];
            if ((c == ')' && open != '(') ||
                (c == '}' && open != '{') ||
                (c == ']' && open != '[')) return 0;
        }
    }
    return t == -1; // stack must be empty at the end
}`
                    },
                    { text: "Examples: `{[()]}` → balanced, `([)]` → not balanced, `((` → not balanced" }
                ]
            },
            {
                title: "9.4 Queue: first in, first out (FIFO)",
                blocks: [
                    { text: "A queue is like a line at a ticket counter: people join at the rear and leave from the front." },
                    {
                        table: {
                            head: ["Operation", "What it does"],
                            rows: [
                                ["`enqueue(x)`", "Add `x` at the rear"],
                                ["`dequeue()`", "Remove and return the front item"],
                                ["`front()`", "Look at the front item"]
                            ]
                        }
                    }
                ]
            },
            {
                title: "9.5 Circular queue using an array",
                blocks: [
                    { text: "In a simple array queue, space at the front is wasted after dequeues. A circular queue wraps around to the start using `%`." },
                    {
                        code: c`#define SIZE 5
int q[SIZE];
int front = 0, rear = -1, count = 0;

void enqueue(int x) {
    if (count == SIZE) { printf("Queue Full\n"); return; }
    rear = (rear + 1) % SIZE; // wrap around
    q[rear] = x;
    count++;
}

int dequeue(void) {
    if (count == 0) { printf("Queue Empty\n"); return -1; }
    int x = q[front];
    front = (front + 1) % SIZE; // wrap around
    count--;
    return x;
}`
                    }
                ]
            },
            {
                title: "9.6 Stack or queue?",
                blocks: [
                    {
                        table: {
                            head: ["Use a stack when...", "Use a queue when..."],
                            rows: [
                                ["The most recent item matters first", "Items must be handled in arrival order"],
                                ["Undo, back button, matching brackets", "Print jobs, customer service lines, BFS (Day 12)"]
                            ]
                        }
                    }
                ]
            }
        ],
        realWorld: "the undo button in editors and the function call stack (stacks); print queues and message queues between servers (queues).",
        aiActivity: "ask AI to \"Quiz me with 3 dry-run questions on stack push and pop operations.\" Answer on paper, then check.",
        mistakes: [
            "Popping from an empty stack without checking (underflow).",
            "In a circular queue, forgetting `% SIZE`, so the index runs past the array.",
            "In bracket matching, forgetting to check that the stack is empty at the end: `((` would wrongly pass."
        ],
        selfCheck: [
            "If you push 1, 2, 3 and then pop twice, what is left on the stack?",
            "What is the difference between LIFO and FIFO?",
            "Why does a circular queue use `% SIZE`?",
            "Reverse a string using a stack."
        ]
    },
    {
        slug: "day-10",
        title: "Day 10: Hashing, Two Pointers and Prefix Sums",
        phase: phase2,
        intro: "Today's three techniques turn many slow `O(n²)` solutions into fast `O(n)` ones. They appear in a large share of easy and medium CodeChef problems.",
        sections: [
            {
                title: "10.1 Counting with an array (simple hashing)",
                blocks: [
                    { text: "When values are small (for example 0 to 1000, or the letters `a` to `z`), use them directly as indexes in a count array." },
                    {
                        code: c`// count how many times each lowercase letter appears
char s[] = "banana";
int freq[26] = {0};
for (int i = 0; s[i] != '\0'; i++) {
    freq[s[i] - 'a']++; // 'a' -> 0, 'b' -> 1, ...
}
// freq['a' - 'a'] = 3, freq['b' - 'a'] = 1, freq['n' - 'a'] = 2`
                    },
                    { text: "One pass, `O(n)`, instead of comparing every pair of characters." }
                ]
            },
            {
                title: "10.2 Hash table with chaining",
                blocks: [
                    { text: "When values are large (like phone numbers), a count array would be too big. A hash function turns a key into a small index. Different keys can land on the same index (a collision), so each slot holds a small linked list (a chain)." },
                    {
                        code: c`#include <stdlib.h>
#define SIZE 10

typedef struct HNode {
    int key;
    struct HNode *next;
} HNode;

HNode *table[SIZE]; // all NULL at the start (global arrays start at 0)

int hash(int key) {
    return ((key % SIZE) + SIZE) % SIZE; // works for negative keys too
}

void insert(int key) {
    int i = hash(key);
    HNode *n = malloc(sizeof(HNode));
    n->key = key;
    n->next = table[i]; // add at the front of the chain
    table[i] = n;
}

int search(int key) {
    for (HNode *t = table[hash(key)]; t != NULL; t = t->next) {
        if (t->key == key) return 1;
    }
    return 0;
}`
                    },
                    { text: "With a good hash function and enough slots, insert and search take about `O(1)` time on average." }
                ]
            },
            {
                title: "10.3 Two pointers",
                blocks: [
                    { text: "Use two indexes that move toward each other (or in the same direction) instead of two nested loops." },
                    { text: "Example: pair with a given sum in a sorted array" },
                    {
                        code: c`int left = 0, right = n - 1;
while (left < right) {
    int sum = a[left] + a[right];
    if (sum == target) { printf("%d %d\n", a[left], a[right]); break; }
    else if (sum < target) left++; // need a bigger sum
    else right--;                  // need a smaller sum
}`
                    },
                    { text: "Dry run: `a = {1, 2, 4, 7, 11, 15}`, target 15" },
                    {
                        table: {
                            head: ["left", "right", "a[left] + a[right]", "Action"],
                            rows: [
                                ["0", "5", "1 + 15 = 16", "Too big: `right--`"],
                                ["0", "4", "1 + 11 = 12", "Too small: `left++`"],
                                ["1", "4", "2 + 11 = 13", "Too small: `left++`"],
                                ["2", "4", "4 + 11 = 15", "Found: 4 and 11"]
                            ]
                        }
                    },
                    { text: "Time `O(n)` instead of `O(n²)` for checking every pair." }
                ]
            },
            {
                title: "10.4 Prefix sums",
                blocks: [
                    { text: "To answer many \"sum of elements from L to R\" questions quickly, build a prefix array once, where `pre[i]` is the sum of the first `i` elements." },
                    {
                        code: c`// a is 1-based: a[1..n]
long long pre[n + 1];
pre[0] = 0;
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] + a[i];
}
// sum of a[L..R] = pre[R] - pre[L - 1], in O(1)`
                    },
                    { text: "Example: `a = {2, 4, 1, 3, 5}` → `pre = {0, 2, 6, 7, 10, 15}`. Sum from position 2 to 4 = `pre[4] - pre[1]` = 10 - 2 = 8 (4 + 1 + 3)." }
                ]
            }
        ],
        realWorld: "hash tables power caches like Redis, database lookups and the symbol table inside every compiler.",
        aiActivity: "solve a \"pair with sum\" problem with two nested loops first, then with two pointers. Ask AI to explain, using your code, why the second version is `O(n)`.",
        mistakes: [
            "Using two pointers on an unsorted array: sort it first.",
            "Prefix sums overflowing `int`: use `long long` for large sums.",
            "Off-by-one errors with prefix indexes: write down `pre[R] - pre[L - 1]` and test it on a tiny example.",
            "A negative key giving a negative hash index: `-7 % 10` is `-7` in C."
        ],
        selfCheck: [
            "How would you find the first non-repeating character in a string in `O(n)`?",
            "What is a collision in hashing, and how does chaining handle it?",
            "Why does the two-pointer method need a sorted array?",
            "Build a prefix sum array for `{3, 1, 4, 1, 5}` and find the sum from position 2 to 5."
        ]
    },
    {
        slug: "day-11",
        title: "Day 11: Trees and Binary Search Trees",
        phase: phase2,
        sections: [
            {
                title: "11.1 Tree vocabulary",
                blocks: [
                    { text: "A tree stores data in a hierarchy, like folders on your computer." },
                    {
                        label: "",
                        output: c`        50          <- root
       /  \
     30    70       <- 30 is the left child of 50
    /  \  /  \
   20  40 60  80    <- leaves (no children)`
                    },
                    {
                        table: {
                            head: ["Term", "Meaning"],
                            rows: [
                                ["Root", "The top node (50)"],
                                ["Parent / child", "50 is the parent of 30 and 70"],
                                ["Leaf", "A node with no children (20, 40, 60, 80)"],
                                ["Height", "Number of levels (3 in this tree)"],
                                ["Binary tree", "Every node has at most 2 children"]
                            ]
                        }
                    }
                ]
            },
            {
                title: "11.2 Binary search tree (BST)",
                blocks: [
                    { text: "A BST is a binary tree with one rule: for every node, all values in its left subtree are smaller, and all values in its right subtree are larger. This makes searching fast, like binary search on a tree." },
                    {
                        code: c`#include <stdio.h>
#include <stdlib.h>

typedef struct TNode {
    int data;
    struct TNode *left, *right;
} TNode;

TNode *newNode(int value) {
    TNode *n = malloc(sizeof(TNode));
    n->data = value;
    n->left = n->right = NULL;
    return n;
}`
                    }
                ]
            },
            {
                title: "11.3 Insert and search",
                blocks: [
                    {
                        code: c`TNode *insert(TNode *root, int value) {
    if (root == NULL) return newNode(value); // found the empty spot
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    return root; // duplicates are ignored
}

int search(TNode *root, int key) {
    if (root == NULL) return 0;
    if (key == root->data) return 1;
    if (key < root->data) return search(root->left, key);
    return search(root->right, key);
}`
                    },
                    { text: "Inserting `50 30 70 20 40 60 80` in this order builds the tree drawn in 11.1." }
                ]
            },
            {
                title: "11.4 Traversals",
                blocks: [
                    { text: "A traversal visits every node once. The three depth-first orders differ only in when you visit the root." },
                    {
                        code: c`void inorder(TNode *r) {   // Left, Root, Right
    if (r == NULL) return;
    inorder(r->left);
    printf("%d ", r->data);
    inorder(r->right);
}

void preorder(TNode *r) {  // Root, Left, Right
    if (r == NULL) return;
    printf("%d ", r->data);
    preorder(r->left);
    preorder(r->right);
}

void postorder(TNode *r) { // Left, Right, Root
    if (r == NULL) return;
    postorder(r->left);
    postorder(r->right);
    printf("%d ", r->data);
}`
                    },
                    { text: "For the tree in 11.1:" },
                    {
                        table: {
                            head: ["Traversal", "Output"],
                            rows: [
                                ["Inorder", "`20 30 40 50 60 70 80` (always sorted for a BST)"],
                                ["Preorder", "`50 30 20 40 70 60 80`"],
                                ["Postorder", "`20 40 30 60 80 70 50`"],
                                ["Level order (uses a queue)", "`50 30 70 20 40 60 80`"]
                            ]
                        }
                    }
                ]
            },
            {
                title: "11.5 Height of a tree",
                blocks: [
                    {
                        code: c`int height(TNode *r) {
    if (r == NULL) return 0;
    int lh = height(r->left);
    int rh = height(r->right);
    return 1 + (lh > rh ? lh : rh);
}`
                    },
                    { text: "In a balanced BST, search takes `O(log n)`. If you insert already-sorted values (1, 2, 3, 4...), the tree becomes a straight line and search becomes `O(n)`." }
                ]
            }
        ],
        realWorld: "file systems (folders inside folders), database indexes (B-trees, a cousin of the BST) and the HTML structure of every web page.",
        aiActivity: "pick an insert order, draw the BST on paper, then ask AI to show the BST (as text) for the same order and compare.",
        mistakes: [
            "Forgetting the `NULL` base case in recursive tree functions: the program crashes.",
            "Writing `insert(root->left, value);` without `root->left = ...`, so the new node is never attached.",
            "Mixing up preorder, inorder and postorder: remember the name tells you where the root goes."
        ],
        selfCheck: [
            "Insert `40 20 60 10 30` into an empty BST and draw it.",
            "Why is the inorder traversal of a BST always sorted?",
            "When does a BST become slow, and why?",
            "Write a function that counts the leaf nodes of a tree."
        ]
    },
    {
        slug: "day-12",
        title: "Day 12: Graphs, BFS and DFS",
        phase: phase2,
        sections: [
            {
                title: "12.1 What is a graph?",
                blocks: [
                    { text: "A graph is a set of vertices (points) joined by edges (lines). Trees are a special kind of graph. Graphs can have cycles and need not have a root." },
                    {
                        label: "",
                        output: c`    0
   / \
  1   2
  |   |
  3   4`
                    },
                    {
                        list: [
                            "Undirected: edges go both ways (friendships).",
                            "Directed: edges have a direction (Instagram follows).",
                            "Weighted: edges have a cost (road distances)."
                        ]
                    },
                    { text: "Today we use small, undirected, unweighted graphs." }
                ]
            },
            {
                title: "12.2 Storing a graph",
                blocks: [
                    {
                        table: {
                            head: ["Method", "Idea", "Space", "Best for"],
                            rows: [
                                ["Adjacency matrix", "`adj[u][v] = 1` if there is an edge", "`O(V²)`", "Small graphs, simple code"],
                                ["Adjacency list", "Each vertex keeps a list of its neighbours", "`O(V + E)`", "Large graphs"]
                            ]
                        }
                    },
                    { text: "We'll use a matrix to keep the code simple." },
                    {
                        code: c`#include <stdio.h>
#define MAXV 100

int adj[MAXV][MAXV]; // starts as all 0
int visited[MAXV];
int V, E;

void readGraph(void) {
    scanf("%d %d", &V, &E);
    for (int i = 0; i < E; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        adj[u][v] = 1;
        adj[v][u] = 1; // undirected: add both ways
    }
}`
                    }
                ]
            },
            {
                title: "12.3 Breadth-first search (BFS)",
                blocks: [
                    { text: "BFS explores the graph level by level: first the start vertex, then all its neighbours, then their neighbours. It uses a queue." },
                    {
                        code: c`void bfs(int start) {
    int queue[MAXV], front = 0, rear = 0;
    for (int i = 0; i < V; i++) visited[i] = 0;

    visited[start] = 1;
    queue[rear++] = start;

    while (front < rear) {
        int u = queue[front++];
        printf("%d ", u);
        for (int v = 0; v < V; v++) {
            if (adj[u][v] && !visited[v]) {
                visited[v] = 1; // mark when adding, not when removing
                queue[rear++] = v;
            }
        }
    }
    printf("\n");
}`
                    },
                    { text: "For the graph in 12.1, BFS from 0 prints `0 1 2 3 4`." },
                    { text: "Because BFS goes level by level, it finds the shortest path (fewest edges) in an unweighted graph." }
                ]
            },
            {
                title: "12.4 Depth-first search (DFS)",
                blocks: [
                    { text: "DFS goes as deep as possible along one path before backtracking. It uses recursion (which uses the call stack)." },
                    {
                        code: c`void dfs(int u) {
    visited[u] = 1;
    printf("%d ", u);
    for (int v = 0; v < V; v++) {
        if (adj[u][v] && !visited[v]) dfs(v);
    }
}`
                    },
                    { text: "For the graph in 12.1, DFS from 0 (after setting `visited` to all 0) prints `0 1 3 2 4`." }
                ]
            },
            {
                title: "12.5 Counting connected components",
                blocks: [
                    { text: "A component is a group of vertices that can reach each other. Start a DFS from every vertex that hasn't been visited yet; each new start is a new component." },
                    {
                        code: c`int countComponents(void) {
    int count = 0;
    for (int i = 0; i < V; i++) visited[i] = 0;
    for (int i = 0; i < V; i++) {
        if (!visited[i]) {
            dfs(i);
            count++;
        }
    }
    return count;
}`
                    }
                ]
            },
            {
                title: "12.6 BFS or DFS?",
                blocks: [
                    {
                        table: {
                            head: ["BFS", "DFS"],
                            rows: [
                                ["Uses a queue", "Uses recursion or a stack"],
                                ["Explores level by level", "Goes deep first, then backtracks"],
                                ["Finds the shortest path in unweighted graphs", "Good for components, cycles and mazes"]
                            ]
                        }
                    }
                ]
            }
        ],
        realWorld: "Google Maps (routes between places), social networks (\"people you may know\" are friends of friends, found by BFS), and routing data across the internet.",
        aiActivity: "draw a graph with 6 vertices on paper, do BFS and DFS by hand, then ask AI to check your order and explain any differences.",
        mistakes: [
            "Forgetting to mark vertices as visited: the program loops forever on a cycle.",
            "Adding an undirected edge only one way (`adj[u][v]` but not `adj[v][u]`).",
            "Not resetting `visited` before running a second BFS or DFS."
        ],
        selfCheck: [
            "What is the difference between a tree and a graph?",
            "Why does BFS use a queue and DFS use recursion?",
            "Which one finds the shortest path in an unweighted graph?",
            "Count the connected components of a graph with 6 vertices and edges 0-1, 1-2, 3-4."
        ],
        next: "Phase 3 (Days 13 to 15) is the team project. Pick the data structures you understood best this week; you'll build something real with them."
    }
]
