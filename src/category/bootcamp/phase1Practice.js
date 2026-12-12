/*
 * Self-check answers and practice problems for Days 1-5.
 * Written for the website; they are not part of the original handbook.
 *
 * answers:  one entry per self-check question, in the same order; each is a list of blocks
 * practice: { title, level, task, input?, output, hint, solution }
 *           `input` and `output` are the sample run. A solution only uses topics
 *           taught up to that day.
 */
let c = String.raw

export let phase1Practice = {
    "day-1": {
        answers: [
            [{ text: "`2`. The `%` operator gives the remainder: 17 = 5 × 3 + 2." }],
            [{ text: "Both numbers are `int`, so C drops the decimal part. Make one of them a decimal number: `5.0 / 2` gives `2.5`." }],
            [{ text: "`=` puts a value into a variable (`x = 5`). `==` asks whether two values are equal (`x == 5`) and gives 1 or 0." }],
            [{
                code: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    if (n > 0) {
        printf("Positive\n");
    } else if (n < 0) {
        printf("Negative\n");
    } else {
        printf("Zero\n");
    }
    return 0;
}`
            }]
        ],
        practice: [
            {
                title: "Name card",
                level: "Easy",
                task: "Print a name, a city and a favourite subject on three separate lines.",
                output: "Name: Asha\nCity: Pune\nSubject: Maths",
                hint: "Use `\\n` at the end of each line. There is nothing to read, so you don't need `scanf`.",
                solution: c`#include <stdio.h>

int main(void) {
    printf("Name: Asha\n");
    printf("City: Pune\n");
    printf("Subject: Maths\n");
    return 0;
}`
            },
            {
                title: "Area and perimeter",
                level: "Easy",
                task: "Read the length and width of a rectangle (whole numbers). Print its area and perimeter.",
                input: "5 3",
                output: "Area = 15\nPerimeter = 16",
                hint: "Area is length × width. Perimeter is 2 × (length + width); the brackets matter.",
                solution: c`#include <stdio.h>

int main(void) {
    int length, width;
    scanf("%d %d", &length, &width);
    printf("Area = %d\n", length * width);
    printf("Perimeter = %d\n", 2 * (length + width));
    return 0;
}`
            },
            {
                title: "Even or odd",
                level: "Easy",
                task: "Read a number and print `Even` or `Odd`.",
                input: "7",
                output: "Odd",
                hint: "An even number leaves remainder 0 when you divide it by 2. Which operator gives the remainder?",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) {
        printf("Even\n");
    } else {
        printf("Odd\n");
    }
    return 0;
}`
            },
            {
                title: "Swap two numbers",
                level: "Medium",
                task: "Read two numbers into `a` and `b`. Swap the values stored in them, then print both.",
                input: "4 9",
                output: "a = 9, b = 4",
                hint: "If you write `a = b;` first, the old value of `a` is lost. Save it in a third variable before that. Think of swapping the contents of two cups using an empty one.",
                solution: c`#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);

    int temp = a; // save the old value of a
    a = b;
    b = temp;

    printf("a = %d, b = %d\n", a, b);
    return 0;
}`
            },
            {
                title: "Largest of three",
                level: "Medium",
                task: "Read three numbers and print the largest.",
                input: "12 45 30",
                output: "45",
                hint: "Start by assuming the first number is the largest. Then compare it with the other two, one at a time.",
                solution: c`#include <stdio.h>

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);

    int max = a;
    if (b > max) max = b;
    if (c > max) max = c;

    printf("%d\n", max);
    return 0;
}`
            },
            {
                title: "Seconds to hours, minutes and seconds",
                level: "Medium",
                task: "Read a number of seconds. Print it as hours, minutes and seconds.",
                input: "3725",
                output: "1 h 2 m 5 s",
                hint: "One hour is 3600 seconds. Use `/` to find how many full hours fit and `%` to find what is left over. Then do the same with 60.",
                solution: c`#include <stdio.h>

int main(void) {
    int total;
    scanf("%d", &total);

    int hours = total / 3600;
    int left = total % 3600; // seconds left after the full hours
    int minutes = left / 60;
    int seconds = left % 60;

    printf("%d h %d m %d s\n", hours, minutes, seconds);
    return 0;
}`
            },
            {
                title: "Leap year",
                level: "Hard",
                task: "Read a year and print `Leap year` or `Not a leap year`. A year is a leap year if it can be divided by 4 but not by 100. Years that can be divided by 400 are leap years too.",
                input: "1900",
                output: "Not a leap year",
                hint: "Turn the rule into one condition with `&&` and `||`. Test it with 2024 (leap), 1900 (not) and 2000 (leap).",
                solution: c`#include <stdio.h>

int main(void) {
    int year;
    scanf("%d", &year);

    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
        printf("Leap year\n");
    } else {
        printf("Not a leap year\n");
    }
    return 0;
}`
            },
            {
                title: "Electricity bill",
                level: "Hard",
                task: "Read the units used and print the bill in rupees. The first 100 units cost Rs 5 each, the next 100 cost Rs 7 each, and every unit above 200 costs Rs 10.",
                input: "250",
                output: "Bill = Rs 1700",
                hint: "For 250 units: 100 units at 5, 100 units at 7 and 50 units at 10. Write one `if` branch for each range, and work out the cost of the full earlier ranges by hand first.",
                solution: c`#include <stdio.h>

int main(void) {
    int units, bill;
    scanf("%d", &units);

    if (units <= 100) {
        bill = units * 5;
    } else if (units <= 200) {
        bill = 100 * 5 + (units - 100) * 7;
    } else {
        bill = 100 * 5 + 100 * 7 + (units - 200) * 10;
    }

    printf("Bill = Rs %d\n", bill);
    return 0;
}`
            }
        ]
    },
    "day-2": {
        answers: [
            [{ text: "5 times, with `i` equal to 0, 2, 4, 6 and 8. When `i` becomes 10 the condition `i < 10` is false." }],
            [{ text: "When the body must run at least once before the condition is checked, such as showing a menu and then checking the user's choice." }],
            [{ text: "`break` ends the whole loop. `continue` skips only the rest of the current round, and the loop carries on." }],
            [{
                code: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= 10; i++) {
        printf("%d x %d = %d\n", n, i, n * i);
    }
    return 0;
}`
            }]
        ],
        practice: [
            {
                title: "Countdown",
                level: "Easy",
                task: "Read `n` and print the numbers from `n` down to 1.",
                input: "5",
                output: "5 4 3 2 1",
                hint: "A loop can go down too: start at `n`, continue while `i >= 1`, and use `i--`.",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = n; i >= 1; i--) {
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}`
            },
            {
                title: "Sum from 1 to n",
                level: "Easy",
                task: "Read `n` and print the sum 1 + 2 + ... + n.",
                input: "10",
                output: "55",
                hint: "Keep a variable `sum` that starts at 0. Add `i` to it in every round, and print it after the loop.",
                solution: c`#include <stdio.h>

int main(void) {
    int n, sum = 0;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        sum += i;
    }
    printf("%d\n", sum);
    return 0;
}`
            },
            {
                title: "Factorial",
                level: "Easy",
                task: "Read `n` (from 0 to 12) and print n! = 1 × 2 × ... × n. Note that 0! is 1.",
                input: "5",
                output: "120",
                hint: "It is like the sum problem, but you multiply. What should the starting value be? If you start at 0, the answer is always 0.",
                solution: c`#include <stdio.h>

int main(void) {
    int n, result = 1;
    scanf("%d", &n);
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    printf("%d\n", result); // 13! is too big for an int
    return 0;
}`
            },
            {
                title: "Days in a month",
                level: "Medium",
                task: "Read a month number (1 to 12) and print how many days it has. Use 28 for February, and print `Invalid month` for any other number. Use `switch`.",
                input: "4",
                output: "30",
                hint: "April, June, September and November have 30 days. Here falling through is useful: you can write several `case` labels one after another and give them one shared `printf`.",
                solution: c`#include <stdio.h>

int main(void) {
    int month;
    scanf("%d", &month);

    switch (month) {
        case 2:
            printf("28\n");
            break;
        case 4: case 6: case 9: case 11:
            printf("30\n");
            break;
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            printf("31\n");
            break;
        default:
            printf("Invalid month\n");
    }
    return 0;
}`
            },
            {
                title: "Reverse a number",
                level: "Medium",
                task: "Read a positive number and print its digits in reverse order as a number.",
                input: "1234",
                output: "4321",
                hint: "Take the last digit with `n % 10`, as in 2.3. Before adding it to the result, multiply the result by 10 to make room for it.",
                solution: c`#include <stdio.h>

int main(void) {
    int n, reversed = 0;
    scanf("%d", &n);
    while (n > 0) {
        int digit = n % 10;
        reversed = reversed * 10 + digit;
        n /= 10;
    }
    printf("%d\n", reversed);
    return 0;
}`
            },
            {
                title: "FizzBuzz",
                level: "Medium",
                task: "Read `n` and go through the numbers 1 to `n`, one per line. Print `Fizz` for multiples of 3, `Buzz` for multiples of 5, `FizzBuzz` for multiples of both, and the number itself otherwise.",
                input: "5",
                output: "1\n2\nFizz\n4\nBuzz",
                hint: "The order of your conditions matters. For 15, which condition must be checked first?",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        if (i % 3 == 0 && i % 5 == 0) printf("FizzBuzz\n");
        else if (i % 3 == 0) printf("Fizz\n");
        else if (i % 5 == 0) printf("Buzz\n");
        else printf("%d\n", i);
    }
    return 0;
}`
            },
            {
                title: "Prime number",
                level: "Hard",
                task: "Read a number and print `Prime` or `Not prime`. A prime number is greater than 1 and can be divided only by 1 and itself.",
                input: "29",
                output: "Prime",
                hint: "Assume the number is prime, then try to prove yourself wrong: check whether any number from 2 upwards divides it. It is enough to check while `i * i <= n`. Don't forget that 1 is not prime.",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    int isPrime = (n > 1); // 1, 0 and negative numbers are not prime
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            isPrime = 0;
            break;         // one divisor is enough
        }
    }

    if (isPrime) printf("Prime\n");
    else printf("Not prime\n");
    return 0;
}`
            },
            {
                title: "Star pyramid",
                level: "Hard",
                task: "Read `n` and print a centred pyramid of stars with `n` rows.",
                input: "4",
                output: "   *\n  ***\n *****\n*******",
                hint: "Write down the number of spaces and stars for each row. Row `i` has `n - i` spaces and `2 * i - 1` stars, so you need two inner loops.",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n - i; j++) printf(" ");
        for (int j = 1; j <= 2 * i - 1; j++) printf("*");
        printf("\n");
    }
    return 0;
}`
            }
        ]
    },
    "day-3": {
        answers: [
            [{ text: "Declaration (the prototype, which tells the compiler the function exists), definition (the code itself) and call (using it)." }],
            [{ text: "C passes a copy of `n`. The function changes only its own copy `x`, which disappears when the function ends." }],
            [{ text: "It keeps calling itself until the call stack is full, and then the program crashes with a stack overflow." }],
            [{
                code: c`#include <stdio.h>

int sumTo(int n) {
    if (n <= 0) return 0;    // base case
    return n + sumTo(n - 1); // n plus the sum of everything below it
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", sumTo(n));
    return 0;
}`
            }]
        ],
        practice: [
            {
                title: "Square function",
                level: "Easy",
                task: "Write a function `int square(int n)` that returns n × n. Read a number in `main`, call the function and print the result.",
                input: "6",
                output: "36",
                hint: "The function should `return` the answer, not print it. Let `main` do the printing.",
                solution: c`#include <stdio.h>

int square(int n) {
    return n * n;
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", square(n));
    return 0;
}`
            },
            {
                title: "Print a line of stars",
                level: "Easy",
                task: "Write a function `void printStars(int n)` that prints `n` stars and then a new line. Use it to print lines of 3, 5 and 3 stars.",
                output: "***\n*****\n***",
                hint: "A `void` function returns nothing, so you call it on a line of its own: `printStars(3);`",
                solution: c`#include <stdio.h>

void printStars(int n) {
    for (int i = 0; i < n; i++) printf("*");
    printf("\n");
}

int main(void) {
    printStars(3);
    printStars(5);
    printStars(3);
    return 0;
}`
            },
            {
                title: "Largest of three, using functions",
                level: "Easy",
                task: "Write `int max2(int a, int b)`. Then write `int max3(int a, int b, int c)` that uses `max2` to find the largest of three numbers.",
                input: "8 21 13",
                output: "21",
                hint: "The result of one call can be passed into another call: what does `max2(max2(a, b), c)` give?",
                solution: c`#include <stdio.h>

int max2(int a, int b) {
    return (a > b) ? a : b;
}

int max3(int a, int b, int c) {
    return max2(max2(a, b), c);
}

int main(void) {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("%d\n", max3(a, b, c));
    return 0;
}`
            },
            {
                title: "All primes up to n",
                level: "Medium",
                task: "Write a function `int isPrime(int n)` that returns 1 or 0. Use it to print every prime number from 2 to `n`.",
                input: "20",
                output: "2 3 5 7 11 13 17 19",
                hint: "Move your Day 2 prime check into the function. In a function you don't need `break`: you can `return 0` as soon as you find a divisor.",
                solution: c`#include <stdio.h>

int isPrime(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 2; i <= n; i++) {
        if (isPrime(i)) printf("%d ", i);
    }
    printf("\n");
    return 0;
}`
            },
            {
                title: "Power",
                level: "Medium",
                task: "Write a recursive function `int power(int base, int exp)` that returns `base` raised to `exp`. `exp` is 0 or more.",
                input: "2 10",
                output: "1024",
                hint: "2¹⁰ is 2 × 2⁹. What is any number to the power 0? That is your base case.",
                solution: c`#include <stdio.h>

int power(int base, int exp) {
    if (exp == 0) return 1;             // base case
    return base * power(base, exp - 1); // recursive case
}

int main(void) {
    int base, exp;
    scanf("%d %d", &base, &exp);
    printf("%d\n", power(base, exp));
    return 0;
}`
            },
            {
                title: "Sum of digits, recursively",
                level: "Medium",
                task: "Write a recursive function that returns the sum of the digits of a number that is 0 or more.",
                input: "1234",
                output: "10",
                hint: "The answer is the last digit plus the digit sum of the rest. `n % 10` gives the last digit and `n / 10` gives the rest.",
                solution: c`#include <stdio.h>

int digitSum(int n) {
    if (n == 0) return 0;             // base case: no digits left
    return n % 10 + digitSum(n / 10); // last digit + the rest
}

int main(void) {
    int n;
    scanf("%d", &n);
    printf("%d\n", digitSum(n));
    return 0;
}`
            },
            {
                title: "Greatest common divisor",
                level: "Hard",
                task: "Read two positive numbers and print the largest number that divides both. Use recursion.",
                input: "48 18",
                output: "6",
                hint: "Euclid's method: the GCD of `a` and `b` is the same as the GCD of `b` and `a % b`. When `b` becomes 0, the answer is `a`. Try 48 and 18 on paper first.",
                solution: c`#include <stdio.h>

int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}

// gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) -> 6

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d\n", gcd(a, b));
    return 0;
}`
            },
            {
                title: "Tower of Hanoi",
                level: "Hard",
                task: "There are `n` disks on rod A, with the largest at the bottom. Print the moves that take them all to rod C. Move one disk at a time, and never put a larger disk on a smaller one. Rod B is a helper.",
                input: "2",
                output: "Move disk 1 from A to B\nMove disk 2 from A to C\nMove disk 1 from B to C",
                hint: "To move `n` disks from A to C: first move `n - 1` disks out of the way to B, then move the largest disk to C, then move the `n - 1` disks from B to C. Trust the recursive call to do the smaller job.",
                solution: c`#include <stdio.h>

void hanoi(int n, char from, char to, char helper) {
    if (n == 0) return;             // nothing to move
    hanoi(n - 1, from, helper, to); // clear the way
    printf("Move disk %d from %c to %c\n", n, from, to);
    hanoi(n - 1, helper, to, from); // put the rest on top
}

int main(void) {
    int n;
    scanf("%d", &n);
    hanoi(n, 'A', 'C', 'B');
    return 0;
}`
            }
        ]
    },
    "day-4": {
        answers: [
            [{ text: "`0` to `7`. `a[8]` is outside the array." }],
            [{ text: "6 bytes: 5 letters plus the null character `'\\0'` that marks the end." }],
            [{ text: "`==` compares the addresses of the two arrays, not the letters inside them. `strcmp(a, b) == 0` compares the letters one by one." }],
            [
                {
                    code: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    for (int i = 0, j = n - 1; i < j; i++, j--) {
        int temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }

    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}`
                },
                { text: "\"In place\" means you don't use a second array. Swap the first with the last, the second with the second last, and stop in the middle." }
            ]
        ],
        practice: [
            {
                title: "Count the even numbers",
                level: "Easy",
                task: "Read `n` and then `n` numbers. Print how many of them are even.",
                input: "5\n4 7 10 3 8",
                output: "3",
                hint: "Keep a counter that starts at 0. Go through the array and add 1 whenever `a[i] % 2 == 0`.",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    int count = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] % 2 == 0) count++;
    }
    printf("%d\n", count);
    return 0;
}`
            },
            {
                title: "How many times does it appear?",
                level: "Easy",
                task: "Read `n`, then `n` numbers, then a number `x`. Print how many times `x` appears in the array. Put the counting in a function.",
                input: "6\n2 5 2 8 2 5\n2",
                output: "3",
                hint: "The function needs the array, its size and `x`: `int countOf(int arr[], int n, int x)`.",
                solution: c`#include <stdio.h>

int countOf(int arr[], int n, int x) {
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] == x) count++;
    }
    return count;
}

int main(void) {
    int n, x;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &x);
    printf("%d\n", countOf(a, n, x));
    return 0;
}`
            },
            {
                title: "Your own strlen",
                level: "Easy",
                task: "Read a word and print its length without using `strlen`.",
                input: "bootcamp",
                output: "8",
                hint: "Every string ends with `'\\0'`. Count the characters until you reach it.",
                solution: c`#include <stdio.h>

int main(void) {
    char word[100];
    scanf("%99s", word);

    int length = 0;
    while (word[length] != '\0') {
        length++;
    }
    printf("%d\n", length);
    return 0;
}`
            },
            {
                title: "Count the vowels",
                level: "Medium",
                task: "Read a word in lowercase letters and print how many vowels (a, e, i, o, u) it has.",
                input: "education",
                output: "5",
                hint: "Compare one character at a time, using single quotes: `s[i] == 'a'`. Join the five checks with `||`.",
                solution: c`#include <stdio.h>

int main(void) {
    char s[100];
    scanf("%99s", s);

    int count = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] == 'a' || s[i] == 'e' || s[i] == 'i' || s[i] == 'o' || s[i] == 'u') {
            count++;
        }
    }
    printf("%d\n", count);
    return 0;
}`
            },
            {
                title: "Sum of each row",
                level: "Medium",
                task: "Read the number of rows and columns, then the matrix. Print the sum of each row on its own line.",
                input: "2 3\n1 2 3\n4 5 6",
                output: "6\n15",
                hint: "Set `sum` back to 0 at the start of every row. If you set it only once, the second answer will be 21.",
                solution: c`#include <stdio.h>

int main(void) {
    int rows, cols;
    scanf("%d %d", &rows, &cols);
    int m[rows][cols];
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) scanf("%d", &m[i][j]);
    }

    for (int i = 0; i < rows; i++) {
        int sum = 0; // start again for each row
        for (int j = 0; j < cols; j++) sum += m[i][j];
        printf("%d\n", sum);
    }
    return 0;
}`
            },
            {
                title: "Second largest",
                level: "Medium",
                task: "Read `n` (at least 2) and then `n` different numbers. Print the second largest. Go through the array only once, without sorting.",
                input: "5\n12 35 1 10 34",
                output: "34",
                hint: "Keep two variables, `first` and `second`. When you find a new largest number, the old largest becomes the second largest. Don't forget numbers that fall between the two.",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    int first, second;
    if (a[0] > a[1]) { first = a[0]; second = a[1]; }
    else { first = a[1]; second = a[0]; }

    for (int i = 2; i < n; i++) {
        if (a[i] > first) {
            second = first; // the old largest is now second
            first = a[i];
        } else if (a[i] > second) {
            second = a[i];
        }
    }
    printf("%d\n", second);
    return 0;
}`
            },
            {
                title: "Rotate an array",
                level: "Hard",
                task: "Read `n`, then `n` numbers, then `k` (0 or more). Move every element `k` places to the left; elements that fall off the front come back at the end.",
                input: "5\n1 2 3 4 5\n2",
                output: "3 4 5 1 2",
                hint: "After the rotation, position `i` holds the element that was at `i + k`. Use `%` to wrap around when `i + k` goes past the end. You can print it without changing the array.",
                solution: c`#include <stdio.h>

int main(void) {
    int n, k;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &k);
    k %= n; // rotating n times changes nothing

    for (int i = 0; i < n; i++) {
        printf("%d ", a[(i + k) % n]); // wrap around at the end
    }
    printf("\n");
    return 0;
}`
            },
            {
                title: "Count the words",
                level: "Hard",
                task: "Read a full line of text and print how many words it has. There may be more than one space between words.",
                input: "C  is fun to learn",
                output: "5",
                hint: "Read the line with `fgets`. Counting spaces fails when there are two in a row. Instead, count the places where a word starts: a character that is not a space, with a space (or nothing) before it.",
                solution: c`#include <stdio.h>

int main(void) {
    char line[200];
    fgets(line, sizeof(line), stdin);

    int words = 0, inWord = 0;
    for (int i = 0; line[i] != '\0'; i++) {
        if (line[i] == ' ' || line[i] == '\n') {
            inWord = 0;
        } else if (!inWord) {
            inWord = 1; // a new word starts here
            words++;
        }
    }
    printf("%d\n", words);
    return 0;
}`
            }
        ]
    },
    "day-5": {
        answers: [
            [{ text: "`p` gives the address of `x`, `*p` gives `7` (the value at that address), and `&x` gives the same address as `p`." }],
            [{ text: "Without pointers, `swap` would get copies of the two values and swap only the copies. With the addresses, it can change the original variables." }],
            [{ text: "Memory you got from `malloc` but never gave back. Avoid it by calling `free` exactly once for every `malloc`, as soon as you no longer need the memory." }],
            [{
                code: c`#include <stdio.h>

struct Book {
    char title[50];
    char author[50];
    float price;
};

int main(void) {
    struct Book b[3];
    for (int i = 0; i < 3; i++) {
        // single words only, e.g. Wings_of_Fire Kalam 250
        scanf("%49s %49s %f", b[i].title, b[i].author, &b[i].price);
    }

    int low = 0;
    for (int i = 1; i < 3; i++) {
        if (b[i].price < b[low].price) low = i;
    }
    printf("Cheapest: %s by %s (%.2f)\n", b[low].title, b[low].author, b[low].price);
    return 0;
}`
            }]
        ],
        practice: [
            {
                title: "Add ten",
                level: "Easy",
                task: "Write a function `void addTen(int *p)` that adds 10 to the caller's variable. Read a number, call the function and print the number.",
                input: "5",
                output: "15",
                hint: "Inside the function, `*p` is the original variable. In `main`, pass its address with `&`.",
                solution: c`#include <stdio.h>

void addTen(int *p) {
    *p = *p + 10;
}

int main(void) {
    int n;
    scanf("%d", &n);
    addTen(&n);
    printf("%d\n", n);
    return 0;
}`
            },
            {
                title: "Sum an array with a pointer",
                level: "Easy",
                task: "Read `n` and then `n` numbers. Print their sum, reaching the elements with `*(p + i)` instead of `a[i]`.",
                input: "4\n10 20 30 40",
                output: "100",
                hint: "An array's name is the address of its first element, so `int *p = a;` needs no `&`.",
                solution: c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    int *p = a, sum = 0;
    for (int i = 0; i < n; i++) {
        sum += *(p + i); // same as a[i]
    }
    printf("%d\n", sum);
    return 0;
}`
            },
            {
                title: "Rectangle structure",
                level: "Easy",
                task: "Make a structure `Rectangle` with a length and a width. Write a function that takes a `Rectangle` and returns its area.",
                input: "6 4",
                output: "Area = 24",
                hint: "Structures can be passed to functions like any other variable. Use the dot operator: `r.length`.",
                solution: c`#include <stdio.h>

typedef struct {
    int length, width;
} Rectangle;

int area(Rectangle r) {
    return r.length * r.width;
}

int main(void) {
    Rectangle r;
    scanf("%d %d", &r.length, &r.width);
    printf("Area = %d\n", area(r));
    return 0;
}`
            },
            {
                title: "Smallest and largest together",
                level: "Medium",
                task: "Write one function that finds both the smallest and the largest number in an array. Print them in `main`.",
                input: "5\n7 2 9 4 6",
                output: "Min = 2, Max = 9",
                hint: "A function can return only one value. Pass the addresses of two variables and let the function fill them in, the way `scanf` does.",
                solution: c`#include <stdio.h>

void minMax(int arr[], int n, int *min, int *max) {
    *min = arr[0];
    *max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < *min) *min = arr[i];
        if (arr[i] > *max) *max = arr[i];
    }
}

int main(void) {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);

    int min, max;
    minMax(a, n, &min, &max);
    printf("Min = %d, Max = %d\n", min, max);
    return 0;
}`
            },
            {
                title: "Average with malloc",
                level: "Medium",
                task: "Read `n`, use `malloc` to make room for `n` marks, read them and print the average with 2 decimal places. Free the memory at the end.",
                input: "4\n70 85 90 64",
                output: "77.25",
                hint: "Follow the pattern in 5.4: `malloc`, check for `NULL`, use it, `free`. Remember integer division when you calculate the average.",
                solution: c`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, sum = 0;
    scanf("%d", &n);

    int *marks = malloc(n * sizeof(int));
    if (marks == NULL) {
        printf("Memory not available\n");
        return 1;
    }

    for (int i = 0; i < n; i++) {
        scanf("%d", &marks[i]);
        sum += marks[i];
    }
    printf("%.2f\n", (float)sum / n);

    free(marks);
    return 0;
}`
            },
            {
                title: "Discount",
                level: "Medium",
                task: "Make a structure `Product` with a name and a price. Write a function `void discount(Product *p, float percent)` that lowers the price of the original product.",
                input: "Pen 200 10",
                output: "Pen: 180.00",
                hint: "The function receives a pointer to a structure, so use `->`: `p->price`. If you passed the structure itself, only a copy would change.",
                solution: c`#include <stdio.h>

typedef struct {
    char name[30];
    float price;
} Product;

void discount(Product *p, float percent) {
    p->price = p->price - p->price * percent / 100;
}

int main(void) {
    Product item;
    float percent;
    scanf("%29s %f %f", item.name, &item.price, &percent);
    discount(&item, percent);
    printf("%s: %.2f\n", item.name, item.price);
    return 0;
}`
            },
            {
                title: "Join two arrays",
                level: "Hard",
                task: "Read two arrays, each with its size first. Write a function that uses `malloc` to make a new array holding the first followed by the second, and returns a pointer to it. Print the new array.",
                input: "3\n1 2 3\n2\n8 9",
                output: "1 2 3 8 9",
                hint: "The new array needs `n + m` elements. Element `i` of the second array goes to position `n + i`. Memory from `malloc` stays valid after the function ends, so the caller must free it.",
                solution: c`#include <stdio.h>
#include <stdlib.h>

int *join(int a[], int n, int b[], int m) {
    int *result = malloc((n + m) * sizeof(int));
    if (result == NULL) return NULL;
    for (int i = 0; i < n; i++) result[i] = a[i];
    for (int i = 0; i < m; i++) result[n + i] = b[i];
    return result;
}

int main(void) {
    int n, m;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &m);
    int b[m];
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);

    int *joined = join(a, n, b, m);
    if (joined == NULL) {
        printf("Memory not available\n");
        return 1;
    }
    for (int i = 0; i < n + m; i++) printf("%d ", joined[i]);
    printf("\n");

    free(joined); // main got the memory, so main frees it
    return 0;
}`
            },
            {
                title: "Two connected nodes",
                level: "Hard",
                task: "Make a structure `Node` with an `int data` and a pointer `next` to another `Node`. Read two numbers, create two nodes with `malloc`, connect the first to the second, and print both values using only the pointer to the first node. This is exactly how a linked list starts on Day 8.",
                input: "10 20",
                output: "10 -> 20",
                hint: "Inside the structure, write `struct Node *next;`. After `first->next = second;`, the second value is `first->next->data`.",
                solution: c`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next; // address of the next node
} Node;

int main(void) {
    Node *first = malloc(sizeof(Node));
    Node *second = malloc(sizeof(Node));
    if (first == NULL || second == NULL) {
        printf("Memory not available\n");
        return 1;
    }

    scanf("%d %d", &first->data, &second->data);
    first->next = second; // connect them
    second->next = NULL;  // nothing after the second node

    printf("%d -> %d\n", first->data, first->next->data);

    free(second);
    free(first);
    return 0;
}`
            }
        ]
    }
}
