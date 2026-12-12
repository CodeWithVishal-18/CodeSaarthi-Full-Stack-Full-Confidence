/*
 * Self-check answers and practice problems for Days 6-12.
 * Written for the website; they are not part of the original handbook.
 * Same format as phase1Practice.js, plus:
 *
 * starter: code shared by all of the day's problems (structures and helpers).
 *          A full program is the starter followed by the solution.
 */
let c = String.raw

export let phase2Practice = {
    "day-6": {
        answers: [
            [{ text: "`O(n²)`: the inner line runs n × n times." }],
            [{ text: "It looks at the middle element and throws away one half. That is only safe if everything on the left is smaller and everything on the right is larger." }],
            [{ text: "20. Each step halves the array, and 2²⁰ is 1,048,576, which is just over a million." }],
            [
                {
                    code: c`int lastOccurrence(int a[], int n, int key) {
    int low = 0, high = n - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) { ans = mid; low = mid + 1; } // keep looking right
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return ans;
}`
                }
            ]
        ],
        practice: [
            {
                title: "Find the position",
                level: "Easy",
                task: "Read `n`, then `n` numbers in any order, then a number `x`. Print the index of the first `x`, or `-1` if it isn't there.",
                input: "5\n7 3 9 3 1\n3",
                output: "1",
                hint: "The array is not sorted, so binary search won't work. Use linear search and return as soon as you find `x`.",
                solution: c`#include <stdio.h>

int linearSearch(int a[], int n, int x) {
    for (int i = 0; i < n; i++) {
        if (a[i] == x) return i;
    }
    return -1;
}

int main(void) {
    int n, x;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &x);
    printf("%d\n", linearSearch(a, n, x));
    return 0;
}

// Time: O(n)`
            },
            {
                title: "Count the steps",
                level: "Easy",
                task: "Read `n`, then `n` sorted numbers, then a number `x`. Find `x` with binary search. Print its index (or -1) and how many times the loop ran.",
                input: "10\n2 5 8 12 16 23 38 56 72 91\n23",
                output: "Index = 5, Steps = 3",
                hint: "Add a counter that goes up by 1 at the start of every round. Compare your result with the dry run in 6.4.",
                solution: c`#include <stdio.h>

int main(void) {
    int n, x;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &x);

    int low = 0, high = n - 1, index = -1, steps = 0;
    while (low <= high) {
        steps++;
        int mid = low + (high - low) / 2;
        if (a[mid] == x) { index = mid; break; }
        else if (a[mid] < x) low = mid + 1;
        else high = mid - 1;
    }
    printf("Index = %d, Steps = %d\n", index, steps);
    return 0;
}

// Time: O(log n)`
            },
            {
                title: "Where would it go?",
                level: "Medium",
                task: "Read `n`, then `n` sorted numbers, then a number `x`. Print the first index whose value is `x` or more. If every number is smaller than `x`, print `n`. This is where you would insert `x` to keep the array sorted.",
                input: "4\n1 3 5 6\n4",
                output: "2",
                hint: "Start with the answer `n`. Whenever `a[mid] >= x`, `mid` is a possible answer: save it and look further left.",
                solution: c`#include <stdio.h>

int insertPosition(int a[], int n, int x) {
    int low = 0, high = n - 1, ans = n;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] >= x) { ans = mid; high = mid - 1; } // maybe there is an earlier one
        else low = mid + 1;
    }
    return ans;
}

int main(void) {
    int n, x;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &x);
    printf("%d\n", insertPosition(a, n, x));
    return 0;
}

// Time: O(log n)`
            },
            {
                title: "Count copies in a sorted array",
                level: "Medium",
                task: "Read `n`, then `n` sorted numbers, then a number `x`. Print how many times `x` appears, in `O(log n)` time.",
                input: "7\n1 2 2 2 2 5 8\n2",
                output: "4",
                hint: "Counting one by one can take `O(n)`. Find the first and the last position of `x` with two binary searches. What is the count if you know both?",
                solution: c`#include <stdio.h>

// wantFirst = 1: first position of x, wantFirst = 0: last position, -1 if missing
int findEdge(int a[], int n, int x, int wantFirst) {
    int low = 0, high = n - 1, ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == x) {
            ans = mid;
            if (wantFirst) high = mid - 1;
            else low = mid + 1;
        }
        else if (a[mid] < x) low = mid + 1;
        else high = mid - 1;
    }
    return ans;
}

int main(void) {
    int n, x;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &x);

    int first = findEdge(a, n, x, 1);
    if (first == -1) printf("0\n");
    else printf("%d\n", findEdge(a, n, x, 0) - first + 1);
    return 0;
}

// Time: O(log n)`
            },
            {
                title: "Square root without sqrt",
                level: "Medium",
                task: "Read a number `n` (0 or more) and print its square root, rounded down to a whole number. Don't use `sqrt`.",
                input: "40",
                output: "6",
                hint: "You can binary-search numbers that aren't in an array. Search between 0 and `n` for the largest `m` where `m * m <= n`. Use `long long`, because `m * m` can be too big for an `int`.",
                solution: c`#include <stdio.h>

int main(void) {
    long long n;
    scanf("%lld", &n);

    long long low = 0, high = n, ans = 0;
    if (high > 3000000000LL) high = 3000000000LL; // keeps mid * mid in range
    while (low <= high) {
        long long mid = low + (high - low) / 2;
        if (mid * mid <= n) { ans = mid; low = mid + 1; } // works, try bigger
        else high = mid - 1;
    }
    printf("%lld\n", ans);
    return 0;
}

// Time: O(log n)`
            },
            {
                title: "Cutting ropes",
                level: "Hard",
                task: "You have `n` ropes and need `k` pieces of equal length (a whole number). You can cut ropes but not join them. Read `n` and `k`, then the rope lengths. Print the longest possible length of a piece, or 0 if it can't be done.",
                input: "3 5\n8 5 12",
                output: "4",
                hint: "For one length L it is easy to check: a rope of length r gives `r / L` pieces. If L works, every shorter length works too, so you can binary-search the answer itself.",
                solution: c`#include <stdio.h>

// how many pieces of length len can we cut?
long long pieces(int rope[], int n, int len) {
    long long count = 0;
    for (int i = 0; i < n; i++) count += rope[i] / len;
    return count;
}

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);
    int rope[n], longest = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &rope[i]);
        if (rope[i] > longest) longest = rope[i];
    }

    int low = 1, high = longest, ans = 0;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (pieces(rope, n, mid) >= k) { ans = mid; low = mid + 1; } // enough, try longer
        else high = mid - 1;                                         // too long
    }
    printf("%d\n", ans);
    return 0;
}

// Time: O(n log m), where m is the longest rope`
            }
        ]
    },
    "day-7": {
        answers: [
            [{ text: "Insertion sort, or bubble sort with the early stop. Both go through the array only once, so they take `O(n)`." }],
            [{ text: "Split the array into two halves, sort each half, and merge the two sorted halves." }],
            [{ text: "Bubble sort is `O(n²)`, which is too slow when `n` is around 10⁵. `qsort` is much faster on large arrays, it is already tested, and you only write a small compare function." }],
            [
                {
                    code: c`void insertionSortDesc(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] < key) { // only this comparison changed: < instead of >
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}`
                }
            ]
        ],
        practice: [
            {
                title: "Is it sorted?",
                level: "Easy",
                task: "Read `n` and then `n` numbers. Print `YES` if they are in ascending order (equal neighbours are fine), otherwise `NO`.",
                input: "5\n1 3 3 7 9",
                output: "YES",
                hint: "You don't need to sort anything. Compare each element with the next one. Where must the loop stop so that `a[i + 1]` stays inside the array?",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    int sorted = 1;
    for (int i = 0; i < n - 1; i++) {
        if (a[i] > a[i + 1]) { sorted = 0; break; }
    }
    if (sorted) printf("YES\n");
    else printf("NO\n");
    return 0;
}

// Time: O(n)`
            },
            {
                title: "K-th smallest",
                level: "Easy",
                task: "Read `n` and `k`, then `n` numbers. Print the k-th smallest number (`k = 1` means the smallest). Write one of today's sorts yourself.",
                input: "5 2\n9 4 7 1 8",
                output: "4",
                hint: "After sorting in ascending order, the smallest number is at index 0. Where is the k-th smallest?",
                solution: c`#include <stdio.h>

void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
    }
}

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    selectionSort(a, n);
    printf("%d\n", a[k - 1]);
    return 0;
}

// Time: O(n²)`
            },
            {
                title: "Count the different values",
                level: "Medium",
                task: "Read `n` (at least 1) and then `n` numbers. Print how many different values there are. Use `qsort`.",
                input: "7\n4 1 4 2 1 1 9",
                output: "4",
                hint: "After sorting, equal values sit next to each other. A value is new when it differs from the one before it.",
                solution: c`#include <stdio.h>
#include <stdlib.h>

int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    qsort(a, n, sizeof(int), cmp);

    int count = 1; // the first value is always new
    for (int i = 1; i < n; i++) {
        if (a[i] != a[i - 1]) count++;
    }
    printf("%d\n", count);
    return 0;
}

// Time: usually O(n log n), for the sorting`
            },
            {
                title: "Sort students by marks",
                level: "Medium",
                task: "Read `n`, then a name and marks for each of `n` students. Print them from highest to lowest marks. If two have the same marks, print them in alphabetical order.",
                input: "4\nRavi 80\nAsha 92\nMeena 80\nKiran 75",
                output: "Asha 92\nMeena 80\nRavi 80\nKiran 75",
                hint: "`qsort` can sort structures too. In the compare function, turn both pointers into `const Student *`. Compare the marks first; if they are equal, return the result of `strcmp` on the names.",
                solution: c`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[30];
    int marks;
} Student;

int cmp(const void *a, const void *b) {
    const Student *s = a, *t = b;
    if (s->marks != t->marks) return (t->marks > s->marks) - (t->marks < s->marks); // high marks first
    return strcmp(s->name, t->name);
}

int main(void) {
    int n;
    scanf("%d", &n);
    Student s[n];
    for (int i = 0; i < n; i++) scanf("%29s %d", s[i].name, &s[i].marks);

    qsort(s, n, sizeof(Student), cmp);

    for (int i = 0; i < n; i++) printf("%s %d\n", s[i].name, s[i].marks);
    return 0;
}`
            },
            {
                title: "Merge two sorted arrays",
                level: "Medium",
                task: "Read two sorted arrays, each with its size first. Print all the numbers in sorted order. Don't sort again: use the fact that both are already sorted.",
                input: "3\n1 5 9\n4\n2 5 6 10",
                output: "1 2 5 5 6 9 10",
                hint: "Keep one index for each array. Compare the two current elements, take the smaller one and move only that index. When one array runs out, take the rest of the other.",
                solution: c`#include <stdio.h>

int main(void) {
    int n, m;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &m);
    int b[m];
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);

    int i = 0, j = 0;
    while (i < n && j < m) {
        if (a[i] <= b[j]) printf("%d ", a[i++]);
        else printf("%d ", b[j++]);
    }
    while (i < n) printf("%d ", a[i++]); // what is left in a
    while (j < m) printf("%d ", b[j++]); // what is left in b
    printf("\n");
    return 0;
}

// Time: O(n + m)`
            },
            {
                title: "Write merge sort",
                level: "Hard",
                task: "Section 7.5 explains the idea of merge sort. Now write it: read `n` and then `n` numbers, and print them in ascending order.",
                input: "6\n38 27 43 3 9 82",
                output: "3 9 27 38 43 82",
                hint: "Solve \"Merge two sorted arrays\" first, because it is step 3. The recursive function sorts `a[left..right]`. The base case is a part with one element. Merge into a temporary array, then copy it back.",
                solution: c`#include <stdio.h>
#include <stdlib.h>

// merge a[left..mid] and a[mid+1..right], which are both sorted
void merge(int a[], int temp[], int left, int mid, int right) {
    int i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
        if (a[i] <= a[j]) temp[k++] = a[i++];
        else temp[k++] = a[j++];
    }
    while (i <= mid) temp[k++] = a[i++];
    while (j <= right) temp[k++] = a[j++];
    for (k = left; k <= right; k++) a[k] = temp[k]; // copy back
}

void mergeSort(int a[], int temp[], int left, int right) {
    if (left >= right) return;            // one element is already sorted
    int mid = left + (right - left) / 2;
    mergeSort(a, temp, left, mid);        // sort the left half
    mergeSort(a, temp, mid + 1, right);   // sort the right half
    merge(a, temp, left, mid, right);
}

int main(void) {
    int n;
    scanf("%d", &n);
    int *a = malloc(n * sizeof(int));
    int *temp = malloc(n * sizeof(int));
    if (a == NULL || temp == NULL) return 1;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    mergeSort(a, temp, 0, n - 1);

    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    free(a);
    free(temp);
    return 0;
}

// Time: O(n log n), extra memory: O(n)`
            }
        ]
    },
    "day-8": {
        answers: [
            [{ text: "In a linked list you only change two pointers, however long the list is. In an array every element must move one place to make room." }],
            [{ text: "They may need to change where the list starts. With `Node *head` the function would get a copy of the pointer, and the caller's `head` would not change." }],
            [{ text: "After `curr->next = prev`, nothing points to the rest of the list any more. Those nodes are lost, and the loop can't continue." }],
            [
                {
                    code: c`int countNodes(Node *head) {
    int count = 0;
    for (Node *t = head; t != NULL; t = t->next) count++;
    return count;
}`
                }
            ]
        ],
        starter: c`#include <stdio.h>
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
}

void insertAtEnd(Node **head, int value) {
    Node *n = createNode(value);
    if (*head == NULL) { *head = n; return; }
    Node *temp = *head;
    while (temp->next != NULL) temp = temp->next;
    temp->next = n;
}

// reads how many numbers there are, then the numbers
Node *readList(void) {
    Node *head = NULL;
    int n, x;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        insertAtEnd(&head, x);
    }
    return head;
}

void printList(Node *head) {
    for (Node *t = head; t != NULL; t = t->next) printf("%d -> ", t->data);
    printf("NULL\n");
}

void freeList(Node *head) {
    while (head != NULL) {
        Node *next = head->next; // save it before freeing
        free(head);
        head = next;
    }
}`,
        practice: [
            {
                title: "Sum of a list",
                level: "Easy",
                task: "Write `int sumList(Node *head)` that returns the sum of all values. Read a list and print its sum.",
                input: "4\n10 20 30 40",
                output: "100",
                hint: "Walk through the list exactly like `printList`, but add `t->data` to a variable instead of printing it.",
                solution: c`int sumList(Node *head) {
    int sum = 0;
    for (Node *t = head; t != NULL; t = t->next) sum += t->data;
    return sum;
}

int main(void) {
    Node *head = readList();
    printf("%d\n", sumList(head));
    freeList(head);
    return 0;
}`
            },
            {
                title: "Find a value",
                level: "Easy",
                task: "Read a list and a number `x`. Print the position of the first node holding `x`, counting from 1, or `-1` if it isn't there.",
                input: "4\n5 8 2 8\n8",
                output: "2",
                hint: "Keep a counter next to the pointer, and move both forward together.",
                solution: c`int findPosition(Node *head, int x) {
    int position = 1;
    for (Node *t = head; t != NULL; t = t->next) {
        if (t->data == x) return position;
        position++;
    }
    return -1;
}

int main(void) {
    Node *head = readList();
    int x;
    scanf("%d", &x);
    printf("%d\n", findPosition(head, x));
    freeList(head);
    return 0;
}`
            },
            {
                title: "Middle of the list",
                level: "Medium",
                task: "Read a list (at least one node) and print the middle value. If there are two middle nodes, print the second one. Go through the list only once, without counting the nodes first.",
                input: "5\n1 2 3 4 5",
                output: "3",
                hint: "Use two pointers: `slow` moves one node at a time and `fast` moves two. Where is `slow` when `fast` reaches the end?",
                solution: c`Node *middle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;       // one step
        fast = fast->next->next; // two steps
    }
    return slow;
}

int main(void) {
    Node *head = readList();
    if (head != NULL) printf("%d\n", middle(head)->data);
    freeList(head);
    return 0;
}`
            },
            {
                title: "Insert into a sorted list",
                level: "Medium",
                task: "Read a sorted list and a number `x`. Insert `x` so that the list stays sorted, then print it.",
                input: "4\n10 20 30 40\n25",
                output: "10 -> 20 -> 25 -> 30 -> 40 -> NULL",
                hint: "There are two cases. If the list is empty or `x` belongs before the first node, `head` changes. Otherwise, stop at the last node that is smaller than `x` and insert after it. Draw the arrows first.",
                solution: c`void insertSorted(Node **head, int x) {
    Node *n = createNode(x);
    if (*head == NULL || (*head)->data >= x) { // goes to the front
        n->next = *head;
        *head = n;
        return;
    }
    Node *t = *head;
    while (t->next != NULL && t->next->data < x) t = t->next;
    n->next = t->next; // first connect the new node to the rest
    t->next = n;       // then connect the list to the new node
}

int main(void) {
    Node *head = readList();
    int x;
    scanf("%d", &x);
    insertSorted(&head, x);
    printList(head);
    freeList(head);
    return 0;
}`
            },
            {
                title: "Remove duplicates",
                level: "Medium",
                task: "Read a sorted list. Remove nodes so that every value appears only once, and free the removed nodes. Print the list.",
                input: "6\n1 1 2 3 3 3",
                output: "1 -> 2 -> 3 -> NULL",
                hint: "In a sorted list, equal values are neighbours. If `t->data == t->next->data`, skip and free the next node but stay on `t`, because there may be a third copy.",
                solution: c`void removeDuplicates(Node *head) {
    Node *t = head;
    while (t != NULL && t->next != NULL) {
        if (t->data == t->next->data) {
            Node *extra = t->next;
            t->next = extra->next; // skip over it
            free(extra);
        } else {
            t = t->next;           // move only when the next value is different
        }
    }
}

int main(void) {
    Node *head = readList();
    removeDuplicates(head);
    printList(head);
    freeList(head);
    return 0;
}`
            },
            {
                title: "Merge two sorted lists",
                level: "Hard",
                task: "Read two sorted lists. Join them into one sorted list by changing the arrows, without creating new nodes for the values. Print the result.",
                input: "3\n1 4 9\n3\n2 4 7",
                output: "1 -> 2 -> 4 -> 4 -> 7 -> 9 -> NULL",
                hint: "This is the merge step from Day 7, with pointers. Start from a dummy node so you don't need a special case for the first node, and keep a `tail` pointer to the end of the merged list.",
                solution: c`Node *mergeLists(Node *a, Node *b) {
    Node dummy = {0, NULL}; // a helper node in front of the result
    Node *tail = &dummy;
    while (a != NULL && b != NULL) {
        if (a->data <= b->data) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = (a != NULL) ? a : b; // attach whatever is left
    return dummy.next;
}

int main(void) {
    Node *a = readList();
    Node *b = readList();
    Node *merged = mergeLists(a, b);
    printList(merged);
    freeList(merged); // a and b are part of merged now
    return 0;
}`
            }
        ]
    },
    "day-9": {
        answers: [
            [{ text: "Only `1`. The pops remove 3 first and then 2." }],
            [{ text: "LIFO (last in, first out): the newest item leaves first, as in a stack. FIFO (first in, first out): the oldest item leaves first, as in a queue." }],
            [{ text: "After the last index, the next position must be 0 again. `(rear + 1) % SIZE` gives 0 when `rear` is `SIZE - 1`, so the free space at the front is used again." }],
            [
                {
                    code: c`#include <stdio.h>

int main(void) {
    char s[100], st[100];
    int top = -1;
    scanf("%99s", s);

    for (int i = 0; s[i] != '\0'; i++) st[++top] = s[i]; // push every letter
    while (top != -1) printf("%c", st[top--]);           // pop them in reverse order
    printf("\n");
    return 0;
}`
                }
            ]
        ],
        practice: [
            {
                title: "Stack commands",
                level: "Easy",
                task: "Read `q`, then `q` commands. `1 x` pushes `x`. `2` pops and prints the popped value, or prints `Empty` if there is nothing to pop. There are at most 100 commands.",
                input: "5\n1 10\n1 20\n2\n2\n2",
                output: "20\n10\nEmpty",
                hint: "Read the command number first. Only when it is 1 do you read a second number. Use the array stack from 9.2.",
                solution: c`#include <stdio.h>
#define MAX 100

int stack[MAX];
int top = -1;

int main(void) {
    int q, command, x;
    scanf("%d", &q);
    while (q--) { // runs q times
        scanf("%d", &command);
        if (command == 1) {
            scanf("%d", &x);
            if (top < MAX - 1) stack[++top] = x;
        } else {
            if (top == -1) printf("Empty\n");
            else printf("%d\n", stack[top--]);
        }
    }
    return 0;
}`
            },
            {
                title: "Ticket counter",
                level: "Easy",
                task: "A waiting room has 3 seats. Read `q`, then `q` commands. `1 x`: person number `x` joins the queue; print `Full` if all seats are taken. `2`: serve the next person and print their number, or `Empty`.",
                input: "7\n1 101\n1 102\n1 103\n1 104\n2\n1 105\n2",
                output: "Full\n101\n102",
                hint: "Use the circular queue from 9.5 with `SIZE` 3. Person 105 gets the seat that became free at the front of the array.",
                solution: c`#include <stdio.h>
#define SIZE 3

int q[SIZE];
int front = 0, rear = -1, count = 0;

int main(void) {
    int commands, command, x;
    scanf("%d", &commands);
    while (commands--) {
        scanf("%d", &command);
        if (command == 1) {
            scanf("%d", &x);
            if (count == SIZE) { printf("Full\n"); continue; }
            rear = (rear + 1) % SIZE;
            q[rear] = x;
            count++;
        } else {
            if (count == 0) { printf("Empty\n"); continue; }
            printf("%d\n", q[front]);
            front = (front + 1) % SIZE;
            count--;
        }
    }
    return 0;
}`
            },
            {
                title: "Remove neighbouring pairs",
                level: "Medium",
                task: "Read a word in lowercase. Whenever two equal letters are next to each other, remove both, and repeat until no such pair is left. Print the result, or `Empty` if nothing is left.",
                input: "abbaca",
                output: "ca",
                hint: "Put the letters on a stack one by one. If the new letter equals the one on top, pop instead of pushing. In the sample, removing `bb` brings two `a`s together.",
                solution: c`#include <stdio.h>

int main(void) {
    char s[100], st[100];
    int top = -1;
    scanf("%99s", s);

    for (int i = 0; s[i] != '\0'; i++) {
        if (top != -1 && st[top] == s[i]) top--; // a pair: remove both
        else st[++top] = s[i];
    }

    if (top == -1) printf("Empty\n");
    for (int i = 0; i <= top; i++) printf("%c", st[i]);
    printf("\n");
    return 0;
}

// Time: O(n)`
            },
            {
                title: "Postfix calculator",
                level: "Medium",
                task: "In postfix notation the operator comes after its two numbers, so `53+` means 5 + 3. Read a valid expression with single-digit numbers and the operators `+`, `-` and `*`, without spaces. Print its value.",
                input: "53+2*",
                output: "16",
                hint: "Push numbers. When you see an operator, pop two numbers, calculate and push the result. The first number you pop is the right-hand one, which matters for `-`. The digit `'5'` becomes the number 5 with `'5' - '0'`.",
                solution: c`#include <stdio.h>

int main(void) {
    char s[100];
    int st[100], top = -1;
    scanf("%99s", s);

    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] >= '0' && s[i] <= '9') {
            st[++top] = s[i] - '0';
        } else {
            int right = st[top--]; // popped first, so it is on the right
            int left = st[top--];
            if (s[i] == '+') st[++top] = left + right;
            else if (s[i] == '-') st[++top] = left - right;
            else st[++top] = left * right;
        }
    }
    printf("%d\n", st[top]);
    return 0;
}

// 53+2*  ->  (5 + 3) * 2  ->  16`
            },
            {
                title: "Queue with a linked list",
                level: "Hard",
                task: "An array queue can become full. Write a queue that uses a linked list, so it can always grow. Read `q` and then `q` commands: `1 x` adds `x`, and `2` removes and prints the front value, or prints `Empty`.",
                input: "5\n1 7\n1 8\n2\n2\n2",
                output: "7\n8\nEmpty",
                hint: "Keep two pointers: `front` to remove from and `rear` to add to, so both operations are `O(1)`. When you remove the last node, `rear` must become `NULL` too.",
                solution: c`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *front = NULL, *rear = NULL;

void enqueue(int x) {
    Node *n = malloc(sizeof(Node));
    n->data = x;
    n->next = NULL;
    if (rear == NULL) front = n; // the queue was empty
    else rear->next = n;
    rear = n;
}

int dequeue(void) {              // call only when the queue is not empty
    Node *old = front;
    int x = old->data;
    front = front->next;
    if (front == NULL) rear = NULL; // that was the last node
    free(old);
    return x;
}

int main(void) {
    int q, command, x;
    scanf("%d", &q);
    while (q--) {
        scanf("%d", &command);
        if (command == 1) {
            scanf("%d", &x);
            enqueue(x);
        } else if (front == NULL) {
            printf("Empty\n");
        } else {
            printf("%d\n", dequeue());
        }
    }
    while (front != NULL) dequeue(); // free what is left
    return 0;
}`
            },
            {
                title: "Next greater number",
                level: "Hard",
                task: "Read `n` and then `n` numbers. For each number, print the first larger number to its right, or `-1` if there is none. Solve it in `O(n)`.",
                input: "5\n4 5 2 10 8",
                output: "5 10 10 -1 -1",
                hint: "Keep a stack of indexes that are still waiting for an answer. When a larger number arrives, it is the answer for every smaller number on top of the stack, so pop them.",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a[n], ans[n], st[n], top = -1;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    for (int i = 0; i < n; i++) {
        ans[i] = -1;
        while (top != -1 && a[st[top]] < a[i]) {
            ans[st[top--]] = a[i]; // a[i] is the answer for this waiting index
        }
        st[++top] = i;             // i now waits for its own answer
    }

    for (int i = 0; i < n; i++) printf("%d ", ans[i]);
    printf("\n");
    return 0;
}

// Time: O(n), because every index is pushed once and popped at most once`
            }
        ]
    },
    "day-10": {
        answers: [
            [
                { text: "Go through the string twice. First count every letter in a `freq` array, then go through it again and stop at the first letter whose count is 1. Two passes are still `O(n)`." },
                {
                    code: c`#include <stdio.h>

int main(void) {
    char s[100];
    int freq[26] = {0};
    scanf("%99s", s); // lowercase letters

    for (int i = 0; s[i] != '\0'; i++) freq[s[i] - 'a']++;
    for (int i = 0; s[i] != '\0'; i++) {
        if (freq[s[i] - 'a'] == 1) { printf("%c\n", s[i]); return 0; }
    }
    printf("None\n");
    return 0;
}`
                }
            ],
            [{ text: "A collision is when two different keys get the same index. With chaining, each slot holds a linked list, so both keys are stored in the same slot's list and the search walks through it." }],
            [{ text: "If the sum is too small, moving `left` forward must give a larger number, and if it is too big, moving `right` back must give a smaller one. That is only true in a sorted array." }],
            [{ text: "`pre = {0, 3, 4, 8, 9, 14}`. The sum from 2 to 5 is `pre[5] - pre[1]` = 14 - 3 = 11 (1 + 4 + 1 + 5)." }]
        ],
        practice: [
            {
                title: "Anagrams",
                level: "Easy",
                task: "Two words are anagrams if they use the same letters the same number of times. Read two lowercase words and print `YES` or `NO`.",
                input: "listen silent",
                output: "YES",
                hint: "Use one count array. Add 1 for every letter of the first word and subtract 1 for every letter of the second. What must the array look like at the end?",
                solution: c`#include <stdio.h>

int main(void) {
    char a[100], b[100];
    int freq[26] = {0};
    scanf("%99s %99s", a, b);

    for (int i = 0; a[i] != '\0'; i++) freq[a[i] - 'a']++;
    for (int i = 0; b[i] != '\0'; i++) freq[b[i] - 'a']--;

    int same = 1;
    for (int i = 0; i < 26; i++) {
        if (freq[i] != 0) same = 0;
    }
    if (same) printf("YES\n");
    else printf("NO\n");
    return 0;
}

// Time: O(n)`
            },
            {
                title: "Many range sums",
                level: "Easy",
                task: "Read `n` and then `n` numbers. Read `q`, then `q` pairs `L R` (positions start at 1). For each pair print the sum from position `L` to `R`.",
                input: "5\n2 4 1 3 5\n2\n2 4\n1 5",
                output: "8\n15",
                hint: "Build the prefix array from 10.4 once, before reading the questions. Then each answer is a single subtraction.",
                solution: c`#include <stdio.h>

int main(void) {
    int n, q;
    scanf("%d", &n);
    long long pre[n + 1];
    pre[0] = 0;
    for (int i = 1; i <= n; i++) {
        int x;
        scanf("%d", &x);
        pre[i] = pre[i - 1] + x;
    }

    scanf("%d", &q);
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        printf("%lld\n", pre[r] - pre[l - 1]);
    }
    return 0;
}

// Time: O(n + q)`
            },
            {
                title: "First number that repeats",
                level: "Medium",
                task: "Read `n` and then `n` numbers from 0 to 1000. Print the first number that you have already seen before, or `-1` if all are different.",
                input: "6\n5 3 8 3 5 1",
                output: "3",
                hint: "Use the values as indexes in an array `seen[1001]`. Check it before you mark the number. In the sample, the second 3 comes before the second 5.",
                solution: c`#include <stdio.h>

int main(void) {
    int n, answer = -1;
    int seen[1001] = {0};
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        if (seen[x] && answer == -1) answer = x; // keep only the first one
        seen[x] = 1;
    }
    printf("%d\n", answer);
    return 0;
}

// Time: O(n)`
            },
            {
                title: "Move zeros to the end",
                level: "Medium",
                task: "Read `n` and then `n` numbers. Move all zeros to the end and keep the other numbers in their order. Don't use a second array.",
                input: "6\n0 4 0 7 1 0",
                output: "4 7 1 0 0 0",
                hint: "Use two indexes moving in the same direction: `i` reads every element, and `place` marks where the next non-zero number goes.",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    int place = 0;                       // next free place for a non-zero number
    for (int i = 0; i < n; i++) {
        if (a[i] != 0) a[place++] = a[i];
    }
    while (place < n) a[place++] = 0;    // fill the rest with zeros

    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}

// Time: O(n)`
            },
            {
                title: "Count different large numbers",
                level: "Hard",
                task: "Read `n` and then `n` numbers, which can be negative or very large. Print how many different values there are, using the hash table from 10.2.",
                input: "6\n1000000000 -7 13 -7 1000000000 3",
                output: "4",
                hint: "A count array would be far too big. For each number, search the hash table; if it is not there, insert it and add 1 to your counter.",
                solution: c`#include <stdio.h>
#include <stdlib.h>
#define SIZE 1009 // more slots means shorter chains

typedef struct HNode {
    int key;
    struct HNode *next;
} HNode;

HNode *table[SIZE];

int hash(int key) {
    return ((key % SIZE) + SIZE) % SIZE;
}

int search(int key) {
    for (HNode *t = table[hash(key)]; t != NULL; t = t->next) {
        if (t->key == key) return 1;
    }
    return 0;
}

void insert(int key) {
    int i = hash(key);
    HNode *n = malloc(sizeof(HNode));
    n->key = key;
    n->next = table[i];
    table[i] = n;
}

int main(void) {
    int n, different = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        if (!search(x)) {
            insert(x);
            different++;
        }
    }
    printf("%d\n", different);

    for (int i = 0; i < SIZE; i++) { // free every chain
        while (table[i] != NULL) {
            HNode *next = table[i]->next;
            free(table[i]);
            table[i] = next;
        }
    }
    return 0;
}`
            },
            {
                title: "Longest part without repeats",
                level: "Hard",
                task: "Read a lowercase word. Print the length of the longest part (letters next to each other) in which no letter repeats.",
                input: "abcabcbb",
                output: "3",
                hint: "Keep a window from `left` to `right`. Add the letter at `right`. If it is now in the window twice, move `left` forward until it isn't. Counting letters in a `freq` array tells you when.",
                solution: c`#include <stdio.h>

int main(void) {
    char s[1001];
    int freq[26] = {0}, left = 0, best = 0;
    scanf("%1000s", s);

    for (int right = 0; s[right] != '\0'; right++) {
        freq[s[right] - 'a']++;
        while (freq[s[right] - 'a'] > 1) { // this letter is in the window twice
            freq[s[left] - 'a']--;
            left++;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    printf("%d\n", best);
    return 0;
}

// Time: O(n), because left and right only move forward`
            }
        ]
    },
    "day-11": {
        answers: [
            [{ label: "", output: "    40\n   /  \\\n  20   60\n /  \\\n10   30" }],
            [{ text: "Inorder visits the left subtree, then the node, then the right subtree. In a BST everything on the left is smaller and everything on the right is larger, so the values come out in ascending order." }],
            [{ text: "When the values are inserted in sorted (or nearly sorted) order. Every new node goes to the same side, the tree becomes a straight line, and searching it takes `O(n)`, like a linked list." }],
            [
                {
                    code: c`int countLeaves(TNode *r) {
    if (r == NULL) return 0;
    if (r->left == NULL && r->right == NULL) return 1; // no children: a leaf
    return countLeaves(r->left) + countLeaves(r->right);
}`
                }
            ]
        ],
        starter: c`#include <stdio.h>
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
}

TNode *insert(TNode *root, int value) {
    if (root == NULL) return newNode(value);
    if (value < root->data) root->left = insert(root->left, value);
    else if (value > root->data) root->right = insert(root->right, value);
    return root;
}

// reads how many numbers there are, then inserts them one by one
TNode *readTree(void) {
    TNode *root = NULL;
    int n, x;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        root = insert(root, x);
    }
    return root;
}

void inorder(TNode *r) {
    if (r == NULL) return;
    inorder(r->left);
    printf("%d ", r->data);
    inorder(r->right);
}

void freeTree(TNode *r) {
    if (r == NULL) return;
    freeTree(r->left);  // children first, then the node itself
    freeTree(r->right);
    free(r);
}`,
        practice: [
            {
                title: "Count and sum",
                level: "Easy",
                task: "Read a BST. Print how many nodes it has and the sum of all values.",
                input: "5\n40 20 60 10 30",
                output: "Nodes = 5, Sum = 160",
                hint: "Think recursively: the number of nodes is 1 (this node) + the nodes on the left + the nodes on the right. An empty tree has 0. The sum works the same way.",
                solution: c`int countNodes(TNode *r) {
    if (r == NULL) return 0;
    return 1 + countNodes(r->left) + countNodes(r->right);
}

int sumNodes(TNode *r) {
    if (r == NULL) return 0;
    return r->data + sumNodes(r->left) + sumNodes(r->right);
}

int main(void) {
    TNode *root = readTree();
    printf("Nodes = %d, Sum = %d\n", countNodes(root), sumNodes(root));
    freeTree(root);
    return 0;
}`
            },
            {
                title: "Smallest and largest",
                level: "Easy",
                task: "Read a BST with at least one node. Print its smallest and largest value without visiting every node.",
                input: "7\n50 30 70 20 40 60 80",
                output: "Min = 20, Max = 80",
                hint: "Smaller values are always on the left. Start at the root and keep going left until you can't. The largest is the same on the other side.",
                solution: c`int main(void) {
    TNode *root = readTree();
    if (root == NULL) return 0;

    TNode *low = root, *high = root;
    while (low->left != NULL) low = low->left;
    while (high->right != NULL) high = high->right;

    printf("Min = %d, Max = %d\n", low->data, high->data);
    freeTree(root);
    return 0;
}`
            },
            {
                title: "On which level?",
                level: "Medium",
                task: "Read a BST and a number `x`. Print the level of `x` (the root is on level 1), or `-1` if it isn't in the tree.",
                input: "7\n50 30 70 20 40 60 80\n60",
                output: "3",
                hint: "Search for `x` as in 11.3, but with a loop: go left or right and add 1 to the level with every step.",
                solution: c`int levelOf(TNode *r, int x) {
    int level = 1;
    while (r != NULL) {
        if (x == r->data) return level;
        r = (x < r->data) ? r->left : r->right;
        level++;
    }
    return -1;
}

int main(void) {
    TNode *root = readTree();
    int x;
    scanf("%d", &x);
    printf("%d\n", levelOf(root, x));
    freeTree(root);
    return 0;
}`
            },
            {
                title: "Level order",
                level: "Medium",
                task: "Read a BST (at most 100 nodes) and print its values level by level, from left to right.",
                input: "7\n50 30 70 20 40 60 80",
                output: "50 30 70 20 40 60 80",
                hint: "Use a queue of node pointers (Day 9). Put the root in. Then repeat: take one node out, print it, and put its children in, left before right.",
                solution: c`void levelOrder(TNode *root) {
    if (root == NULL) return;
    TNode *queue[100];
    int front = 0, rear = 0;
    queue[rear++] = root;
    while (front < rear) {
        TNode *r = queue[front++];
        printf("%d ", r->data);
        if (r->left != NULL) queue[rear++] = r->left;
        if (r->right != NULL) queue[rear++] = r->right;
    }
    printf("\n");
}

int main(void) {
    TNode *root = readTree();
    levelOrder(root);
    freeTree(root);
    return 0;
}`
            },
            {
                title: "Lowest common ancestor",
                level: "Hard",
                task: "Read a BST and two values `a` and `b` that are both in it. Print the lowest node that has both of them below it. A node counts as being below itself.",
                input: "7\n50 30 70 20 40 60 80\n20 40",
                output: "30",
                hint: "Start at the root. If both values are smaller, the answer is on the left; if both are larger, it is on the right. What does it mean when neither is true?",
                solution: c`int main(void) {
    TNode *root = readTree();
    int a, b;
    scanf("%d %d", &a, &b);

    TNode *r = root;
    while (r != NULL) {
        if (a < r->data && b < r->data) r = r->left;
        else if (a > r->data && b > r->data) r = r->right;
        else break; // a and b split here, or one of them is this node
    }
    if (r != NULL) printf("%d\n", r->data);
    freeTree(root);
    return 0;
}`
            },
            {
                title: "Delete from a BST",
                level: "Hard",
                task: "Read a BST and a number `x`. Delete `x` if it is there, then print the inorder traversal. You need this for the student record project on Day 13.",
                input: "7\n50 30 70 20 40 60 80\n50",
                output: "20 30 40 60 70 80",
                hint: "Find the node first, then handle three cases. No children: remove it. One child: put the child in its place. Two children: copy in the smallest value from the right subtree, then delete that value from the right subtree.",
                solution: c`// returns the root of the tree after deleting x
TNode *deleteNode(TNode *root, int x) {
    if (root == NULL) return NULL; // x is not in the tree

    if (x < root->data) root->left = deleteNode(root->left, x);
    else if (x > root->data) root->right = deleteNode(root->right, x);
    else if (root->left == NULL) { // no child, or only a right child
        TNode *child = root->right;
        free(root);
        return child;
    }
    else if (root->right == NULL) { // only a left child
        TNode *child = root->left;
        free(root);
        return child;
    }
    else {                          // two children
        TNode *next = root->right;  // the next larger value
        while (next->left != NULL) next = next->left;
        root->data = next->data;
        root->right = deleteNode(root->right, next->data);
    }
    return root;
}

int main(void) {
    TNode *root = readTree();
    int x;
    scanf("%d", &x);
    root = deleteNode(root, x); // the root itself may change
    inorder(root);
    printf("\n");
    freeTree(root);
    return 0;
}`
            }
        ]
    },
    "day-12": {
        answers: [
            [{ text: "A tree is a connected graph without cycles, so there is exactly one path between any two nodes. A graph can have cycles, can be in several separate pieces, and has no root." }],
            [{ text: "BFS must handle vertices in the order it found them, closest first, and that is what a queue does. DFS must come back to the most recent vertex when it gets stuck, and the call stack remembers that for you." }],
            [{ text: "BFS, because it visits all vertices at distance 1, then distance 2, and so on." }],
            [{ text: "3 components: {0, 1, 2}, {3, 4} and {5}. Vertex 5 has no edges, so it is a component by itself." }]
        ],
        starter: c`#include <stdio.h>
#define MAXV 100

int adj[MAXV][MAXV];
int visited[MAXV];
int V, E;

// reads the number of vertices and edges, then the edges (undirected)
void readGraph(void) {
    scanf("%d %d", &V, &E);
    for (int i = 0; i < E; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        adj[u][v] = 1;
        adj[v][u] = 1;
    }
}`,
        practice: [
            {
                title: "Count the neighbours",
                level: "Easy",
                task: "Read a graph. For every vertex, print how many neighbours it has.",
                input: "5 4\n0 1\n0 2\n1 3\n2 4",
                output: "0: 2\n1: 2\n2: 2\n3: 1\n4: 1",
                hint: "The neighbours of `u` are the 1s in row `u` of the matrix. Add up each row.",
                solution: c`int main(void) {
    readGraph();
    for (int u = 0; u < V; u++) {
        int count = 0;
        for (int v = 0; v < V; v++) count += adj[u][v];
        printf("%d: %d\n", u, count);
    }
    return 0;
}`
            },
            {
                title: "Can you get there?",
                level: "Easy",
                task: "Read a graph and two vertices `s` and `t`. Print `YES` if you can travel from `s` to `t`, otherwise `NO`.",
                input: "5 3\n0 1\n1 2\n3 4\n0 2",
                output: "YES",
                hint: "Run a DFS from `s`. After it finishes, every vertex you can reach is marked in `visited`.",
                solution: c`void dfs(int u) {
    visited[u] = 1;
    for (int v = 0; v < V; v++) {
        if (adj[u][v] && !visited[v]) dfs(v);
    }
}

int main(void) {
    int s, t;
    readGraph();
    scanf("%d %d", &s, &t);
    dfs(s);
    if (visited[t]) printf("YES\n");
    else printf("NO\n");
    return 0;
}`
            },
            {
                title: "Distance to every vertex",
                level: "Medium",
                task: "Read a graph. Print the smallest number of edges from vertex 0 to every vertex, in order. Print `-1` for vertices you can't reach.",
                input: "6 5\n0 1\n0 2\n1 3\n2 3\n3 4",
                output: "0 1 1 2 3 -1",
                hint: "Use BFS with an array `dist` filled with -1. When you discover `v` from `u`, set `dist[v] = dist[u] + 1`. You don't need `visited`: a distance of -1 already means \"not visited\".",
                solution: c`int main(void) {
    int dist[MAXV], queue[MAXV], front = 0, rear = 0;
    readGraph();
    for (int i = 0; i < V; i++) dist[i] = -1;

    dist[0] = 0;
    queue[rear++] = 0;
    while (front < rear) {
        int u = queue[front++];
        for (int v = 0; v < V; v++) {
            if (adj[u][v] && dist[v] == -1) {
                dist[v] = dist[u] + 1;
                queue[rear++] = v;
            }
        }
    }

    for (int i = 0; i < V; i++) printf("%d ", dist[i]);
    printf("\n");
    return 0;
}`
            },
            {
                title: "Largest group of friends",
                level: "Medium",
                task: "Vertices are people and edges are friendships. People belong to the same group if they are connected, directly or through others. Print the size of the largest group.",
                input: "7 4\n0 1\n1 2\n3 4\n5 6",
                output: "3",
                hint: "A group is a connected component (12.5). Let `dfs` return the number of vertices it visited: 1 for itself plus the results of its calls.",
                solution: c`int dfs(int u) { // returns how many vertices were visited
    visited[u] = 1;
    int size = 1;
    for (int v = 0; v < V; v++) {
        if (adj[u][v] && !visited[v]) size += dfs(v);
    }
    return size;
}

int main(void) {
    int largest = 0;
    readGraph();
    for (int i = 0; i < V; i++) {
        if (!visited[i]) {
            int size = dfs(i);
            if (size > largest) largest = size;
        }
    }
    printf("%d\n", largest);
    return 0;
}`
            },
            {
                title: "Print the shortest path",
                level: "Hard",
                task: "Read a graph and two vertices `s` and `t`. Print the vertices on a shortest path from `s` to `t`, or `No path`. If there are several shortest paths, any one is correct. You need this for the route finder project on Day 13.",
                input: "6 6\n0 1\n1 2\n2 5\n0 3\n3 4\n2 4\n0 5",
                output: "0 1 2 5",
                hint: "During BFS, remember where you came from: `parent[v] = u`. Then walk back from `t` to `s` through the parents. That gives the path in reverse, so store it in an array and print it backwards.",
                solution: c`int main(void) {
    int parent[MAXV], queue[MAXV], front = 0, rear = 0, s, t;
    readGraph();
    scanf("%d %d", &s, &t);

    visited[s] = 1;
    parent[s] = -1; // the start has no parent
    queue[rear++] = s;
    while (front < rear) {
        int u = queue[front++];
        for (int v = 0; v < V; v++) {
            if (adj[u][v] && !visited[v]) {
                visited[v] = 1;
                parent[v] = u; // we reached v from u
                queue[rear++] = v;
            }
        }
    }

    if (!visited[t]) {
        printf("No path\n");
        return 0;
    }
    int path[MAXV], length = 0;
    for (int v = t; v != -1; v = parent[v]) path[length++] = v;
    for (int i = length - 1; i >= 0; i--) printf("%d ", path[i]);
    printf("\n");
    return 0;
}`
            },
            {
                title: "Is there a cycle?",
                level: "Hard",
                task: "Read an undirected graph. Print `YES` if it has a cycle, otherwise `NO`. It may be in several pieces.",
                input: "5 4\n0 1\n1 2\n2 0\n3 4",
                output: "YES",
                hint: "During DFS, a neighbour that is already visited means there is a cycle, unless it is the vertex you just came from. Pass that vertex to `dfs` as a second parameter.",
                solution: c`// returns 1 if a cycle is found
int dfs(int u, int from) {
    visited[u] = 1;
    for (int v = 0; v < V; v++) {
        if (!adj[u][v] || v == from) continue; // not a neighbour, or where we came from
        if (visited[v]) return 1;              // reached v in a second way: a cycle
        if (dfs(v, u)) return 1;
    }
    return 0;
}

int main(void) {
    int cycle = 0;
    readGraph();
    for (int i = 0; i < V && !cycle; i++) {
        if (!visited[i]) cycle = dfs(i, -1);
    }
    if (cycle) printf("YES\n");
    else printf("NO\n");
    return 0;
}`
            }
        ]
    }
}
