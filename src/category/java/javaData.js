export let javaCourse = [
    {
        "id": 1,
        "title": "Introduction",
        "description": "Learn what Java is, how JDK, JRE and JVM work together, and write your first Java program.",
        "topics": [
            {
                "id": 1,
                "title": "What is Java?",
                "description": "Java is an object-oriented, platform-independent programming language. It is widely used for backend systems, Android apps and enterprise software.",
                "example": "// Write once, run anywhere\n// Java code -> bytecode -> runs on any JVM"
            },
            {
                "id": 2,
                "title": "JDK, JRE and JVM",
                "description": "The JVM runs Java bytecode. The JRE is the JVM plus the libraries needed to run programs. The JDK is the JRE plus tools like the compiler (javac) needed to develop programs.",
                "example": "JDK = JRE + development tools (javac, jar, javadoc)\nJRE = JVM + core libraries\nJVM = runs .class bytecode"
            },
            {
                "id": 3,
                "title": "First Java Program",
                "description": "Every Java program needs a class and a main method. Execution starts from main.",
                "example": "public class Hello {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}"
            },
            {
                "id": 4,
                "title": "Compiling and Running",
                "description": "javac compiles a .java file into a .class bytecode file. java runs the bytecode on the JVM. The file name must match the public class name.",
                "example": "javac Hello.java   // creates Hello.class\njava Hello         // prints Hello, Java!"
            },
            {
                "id": 5,
                "title": "Comments",
                "description": "Comments are ignored by the compiler. Java has single-line, multi-line and documentation comments.",
                "example": "// single-line comment\n\n/* multi-line\n   comment */\n\n/** Javadoc comment for documentation */"
            },
            {
                "id": 6,
                "title": "Printing Output",
                "description": "System.out.println prints and moves to a new line. System.out.print stays on the same line. printf formats output.",
                "example": "System.out.print(\"Hi \");\nSystem.out.println(\"there\");\nSystem.out.printf(\"Age: %d%n\", 21);"
            }
        ],
        "quiz": [
            {
                "question": "Which component actually runs Java bytecode?",
                "options": [
                    "JDK",
                    "JVM",
                    "javac"
                ],
                "answer": "JVM"
            },
            {
                "question": "What does javac produce from a .java file?",
                "options": [
                    "A .exe file",
                    "A .class bytecode file",
                    "A .jar file"
                ],
                "answer": "A .class bytecode file"
            },
            {
                "question": "Where does a Java program start running?",
                "options": [
                    "The first line of the file",
                    "The main method",
                    "The constructor"
                ],
                "answer": "The main method"
            }
        ],
        "practice": [
            {
                "task": "Install the JDK, then compile and run a program that prints your name.",
                "hint": "Check the install with java -version and javac -version."
            },
            {
                "task": "Print a 3-line introduction about yourself using println and printf.",
                "hint": "Use %s for text and %d for numbers in printf."
            }
        ]
    },
    {
        "id": 2,
        "title": "Variables & Data Types",
        "description": "Store data in variables and learn Java's primitive and reference data types.",
        "topics": [
            {
                "id": 1,
                "title": "Declaring Variables",
                "description": "A variable has a type, a name and a value. Java is statically typed, so the type is fixed when you declare it.",
                "example": "int age = 21;\nString name = \"Rahul\";\ndouble price = 99.50;"
            },
            {
                "id": 2,
                "title": "Primitive Data Types",
                "description": "Java has 8 primitive types: byte, short, int, long for whole numbers; float, double for decimals; char for one character; boolean for true/false.",
                "example": "byte b = 10;\nshort s = 1000;\nint i = 100000;\nlong l = 10000000000L;\nfloat f = 3.14f;\ndouble d = 3.14159;\nchar c = 'A';\nboolean ok = true;"
            },
            {
                "id": 3,
                "title": "Reference Types",
                "description": "Reference types store the address of an object, not the value itself. String, arrays and objects of your classes are reference types.",
                "example": "String city = \"Pune\";\nint[] marks = {90, 85, 70};\nStudent s = new Student();"
            },
            {
                "id": 4,
                "title": "Type Casting",
                "description": "Widening (small to big type) happens automatically. Narrowing (big to small type) needs an explicit cast and may lose data.",
                "example": "int x = 10;\ndouble y = x;          // widening: 10.0\n\ndouble p = 9.99;\nint q = (int) p;       // narrowing: 9"
            },
            {
                "id": 5,
                "title": "Constants with final",
                "description": "A final variable cannot be changed after it is set. Constants are usually written in UPPER_CASE.",
                "example": "final double PI = 3.14159;\n// PI = 3; // compile error"
            },
            {
                "id": 6,
                "title": "var (Local Type Inference)",
                "description": "Since Java 10, var lets the compiler work out the type of a local variable from its value. The type is still fixed.",
                "example": "var count = 10;        // int\nvar message = \"Hi\";    // String"
            }
        ],
        "quiz": [
            {
                "question": "How many primitive data types does Java have?",
                "options": [
                    "6",
                    "8",
                    "10"
                ],
                "answer": "8"
            },
            {
                "question": "Which type stores true or false?",
                "options": [
                    "char",
                    "boolean",
                    "byte"
                ],
                "answer": "boolean"
            },
            {
                "question": "What is the result of (int) 7.9?",
                "options": [
                    "8",
                    "7",
                    "7.9"
                ],
                "answer": "7"
            }
        ],
        "practice": [
            {
                "task": "Declare variables for a student's name, roll number, percentage and pass status, and print them.",
                "hint": "Use String, int, double and boolean."
            },
            {
                "task": "Convert a temperature from Celsius (double) to an int Fahrenheit value.",
                "hint": "F = C * 9 / 5 + 32, then cast with (int)."
            }
        ]
    },
    {
        "id": 3,
        "title": "Operators",
        "description": "Use arithmetic, relational, logical, assignment, unary and ternary operators.",
        "topics": [
            {
                "id": 1,
                "title": "Arithmetic Operators",
                "description": "+, -, *, / and %. Dividing two ints gives an int and drops the decimal part.",
                "example": "int a = 10, b = 3;\nSystem.out.println(a / b);  // 3\nSystem.out.println(a % b);  // 1\nSystem.out.println(10.0 / 3); // 3.333..."
            },
            {
                "id": 2,
                "title": "Relational Operators",
                "description": "==, !=, >, <, >= and <= compare values and return a boolean.",
                "example": "int x = 5;\nSystem.out.println(x > 3);   // true\nSystem.out.println(x == 10); // false"
            },
            {
                "id": 3,
                "title": "Logical Operators",
                "description": "&& (and), || (or) and ! (not) combine boolean conditions. && and || stop early when the result is already known (short-circuit).",
                "example": "int age = 20;\nboolean hasId = true;\nif (age >= 18 && hasId) {\n    System.out.println(\"Allowed\");\n}"
            },
            {
                "id": 4,
                "title": "Assignment Operators",
                "description": "= assigns a value. +=, -=, *=, /= and %= update a variable using its current value.",
                "example": "int total = 100;\ntotal += 50;  // 150\ntotal -= 20;  // 130\ntotal *= 2;   // 260"
            },
            {
                "id": 5,
                "title": "Increment and Decrement",
                "description": "++ adds 1 and -- subtracts 1. Prefix (++x) changes the value first; postfix (x++) uses the old value first.",
                "example": "int x = 5;\nint a = x++; // a = 5, x = 6\nint b = ++x; // b = 7, x = 7"
            },
            {
                "id": 6,
                "title": "Ternary Operator",
                "description": "condition ? valueIfTrue : valueIfFalse is a short form of a simple if-else.",
                "example": "int marks = 72;\nString result = marks >= 35 ? \"Pass\" : \"Fail\";"
            }
        ],
        "quiz": [
            {
                "question": "What is the value of 7 / 2 in Java when both are int?",
                "options": [
                    "3.5",
                    "3",
                    "4"
                ],
                "answer": "3"
            },
            {
                "question": "What does 10 % 4 return?",
                "options": [
                    "2",
                    "2.5",
                    "4"
                ],
                "answer": "2"
            },
            {
                "question": "If x = 5, what is the value of y after int y = x++;?",
                "options": [
                    "5",
                    "6",
                    "4"
                ],
                "answer": "5"
            }
        ],
        "practice": [
            {
                "task": "Check if a number is even or odd using the ternary operator.",
                "hint": "num % 2 == 0 ? \"Even\" : \"Odd\""
            },
            {
                "task": "Calculate simple interest from principal, rate and time.",
                "hint": "SI = P * R * T / 100. Use double to keep decimals."
            }
        ]
    },
    {
        "id": 4,
        "title": "Conditional Statements",
        "description": "Make decisions in code with if, else if, else and switch.",
        "topics": [
            {
                "id": 1,
                "title": "if Statement",
                "description": "Runs a block only when the condition is true.",
                "example": "int temp = 38;\nif (temp > 35) {\n    System.out.println(\"It's hot\");\n}"
            },
            {
                "id": 2,
                "title": "if-else",
                "description": "Runs one block when the condition is true and another when it is false.",
                "example": "int age = 16;\nif (age >= 18) {\n    System.out.println(\"Can vote\");\n} else {\n    System.out.println(\"Cannot vote\");\n}"
            },
            {
                "id": 3,
                "title": "else-if Ladder",
                "description": "Checks several conditions in order and runs the first one that is true.",
                "example": "int marks = 78;\nif (marks >= 90) {\n    System.out.println(\"A\");\n} else if (marks >= 75) {\n    System.out.println(\"B\");\n} else if (marks >= 50) {\n    System.out.println(\"C\");\n} else {\n    System.out.println(\"Fail\");\n}"
            },
            {
                "id": 4,
                "title": "Nested if",
                "description": "An if inside another if, for decisions that depend on an earlier decision.",
                "example": "if (loggedIn) {\n    if (isAdmin) {\n        System.out.println(\"Admin panel\");\n    }\n}"
            },
            {
                "id": 5,
                "title": "switch Statement",
                "description": "Chooses a block based on a value. Use break to stop falling through to the next case.",
                "example": "int day = 3;\nswitch (day) {\n    case 1: System.out.println(\"Mon\"); break;\n    case 2: System.out.println(\"Tue\"); break;\n    case 3: System.out.println(\"Wed\"); break;\n    default: System.out.println(\"Other\");\n}"
            },
            {
                "id": 6,
                "title": "Switch Expressions (Java 14+)",
                "description": "The arrow form of switch returns a value and does not fall through, so no break is needed.",
                "example": "String name = switch (day) {\n    case 1 -> \"Mon\";\n    case 2 -> \"Tue\";\n    case 6, 7 -> \"Weekend\";\n    default -> \"Weekday\";\n};"
            }
        ],
        "quiz": [
            {
                "question": "What happens if you forget break in a classic switch case?",
                "options": [
                    "Compile error",
                    "Execution falls through to the next case",
                    "The switch stops"
                ],
                "answer": "Execution falls through to the next case"
            },
            {
                "question": "Which block runs when no case matches in a switch?",
                "options": [
                    "else",
                    "default",
                    "finally"
                ],
                "answer": "default"
            }
        ],
        "practice": [
            {
                "task": "Print the grade for a student's marks using an else-if ladder.",
                "hint": "Check the highest range first."
            },
            {
                "task": "Write a calculator that takes two numbers and an operator (+, -, *, /) and uses switch.",
                "hint": "Switch on a char and handle division by zero."
            }
        ]
    },
    {
        "id": 5,
        "title": "Loops",
        "description": "Repeat code with for, while, do-while and the enhanced for loop, and control loops with break and continue.",
        "topics": [
            {
                "id": 1,
                "title": "for Loop",
                "description": "Best when you know how many times to repeat. It has initialization, condition and update.",
                "example": "for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}"
            },
            {
                "id": 2,
                "title": "while Loop",
                "description": "Repeats while the condition is true. The condition is checked before each run.",
                "example": "int n = 5;\nwhile (n > 0) {\n    System.out.println(n);\n    n--;\n}"
            },
            {
                "id": 3,
                "title": "do-while Loop",
                "description": "Runs the body first and checks the condition after, so it always runs at least once.",
                "example": "int choice;\ndo {\n    choice = readMenuChoice();\n} while (choice != 0);"
            },
            {
                "id": 4,
                "title": "Enhanced for (for-each)",
                "description": "Loops over every element of an array or collection without an index.",
                "example": "int[] nums = {10, 20, 30};\nfor (int n : nums) {\n    System.out.println(n);\n}"
            },
            {
                "id": 5,
                "title": "break and continue",
                "description": "break exits the loop. continue skips the rest of the current iteration and moves to the next one.",
                "example": "for (int i = 1; i <= 10; i++) {\n    if (i == 3) continue; // skip 3\n    if (i == 6) break;    // stop at 6\n    System.out.println(i);\n}"
            },
            {
                "id": 6,
                "title": "Nested Loops",
                "description": "A loop inside another loop. Common for patterns and tables.",
                "example": "for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print(\"* \");\n    }\n    System.out.println();\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which loop always runs at least once?",
                "options": [
                    "for",
                    "while",
                    "do-while"
                ],
                "answer": "do-while"
            },
            {
                "question": "What does continue do?",
                "options": [
                    "Exits the loop",
                    "Skips to the next iteration",
                    "Restarts the program"
                ],
                "answer": "Skips to the next iteration"
            }
        ],
        "practice": [
            {
                "task": "Print the multiplication table of a number from 1 to 10.",
                "hint": "Use a for loop and print num + \" x \" + i + \" = \" + num * i."
            },
            {
                "task": "Find the sum of digits of a number, for example 1234 -> 10.",
                "hint": "Use a while loop with n % 10 and n / 10."
            }
        ]
    },
    {
        "id": 6,
        "title": "Arrays",
        "description": "Store many values of the same type in one variable with one-dimensional and two-dimensional arrays.",
        "topics": [
            {
                "id": 1,
                "title": "Creating Arrays",
                "description": "An array has a fixed size. Indexes start at 0. Unset elements get default values (0, false or null).",
                "example": "int[] marks = new int[5];\nmarks[0] = 90;\n\nString[] names = {\"Asha\", \"Ravi\", \"Neha\"};"
            },
            {
                "id": 2,
                "title": "Array Length and Looping",
                "description": "array.length gives the size. Loop from 0 to length - 1.",
                "example": "int[] nums = {4, 8, 15, 16};\nfor (int i = 0; i < nums.length; i++) {\n    System.out.println(nums[i]);\n}"
            },
            {
                "id": 3,
                "title": "ArrayIndexOutOfBoundsException",
                "description": "Accessing an index below 0 or at length or above throws an exception at runtime.",
                "example": "int[] a = new int[3];\na[3] = 10; // ArrayIndexOutOfBoundsException"
            },
            {
                "id": 4,
                "title": "2D Arrays",
                "description": "A 2D array is an array of arrays, useful for tables and matrices.",
                "example": "int[][] matrix = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\nSystem.out.println(matrix[1][2]); // 6"
            },
            {
                "id": 5,
                "title": "Arrays Utility Class",
                "description": "java.util.Arrays has ready-made methods to sort, search, fill and print arrays.",
                "example": "import java.util.Arrays;\n\nint[] nums = {5, 2, 9, 1};\nArrays.sort(nums);\nSystem.out.println(Arrays.toString(nums)); // [1, 2, 5, 9]"
            }
        ],
        "quiz": [
            {
                "question": "What is the index of the first element in a Java array?",
                "options": [
                    "0",
                    "1",
                    "-1"
                ],
                "answer": "0"
            },
            {
                "question": "How do you get the size of an array named arr?",
                "options": [
                    "arr.size()",
                    "arr.length",
                    "arr.length()"
                ],
                "answer": "arr.length"
            },
            {
                "question": "What is the default value of an int array element?",
                "options": [
                    "null",
                    "0",
                    "undefined"
                ],
                "answer": "0"
            }
        ],
        "practice": [
            {
                "task": "Find the largest and smallest numbers in an array.",
                "hint": "Start with the first element and compare it with the rest."
            },
            {
                "task": "Reverse an array in place without using another array.",
                "hint": "Swap elements from both ends moving towards the middle."
            }
        ]
    },
    {
        "id": 7,
        "title": "Strings",
        "description": "Work with text using String methods, immutability and StringBuilder.",
        "topics": [
            {
                "id": 1,
                "title": "Creating Strings",
                "description": "Strings can be created with a literal or with new. Literals are stored in the String pool and reused.",
                "example": "String a = \"Java\";\nString b = \"Java\";           // same object from the pool\nString c = new String(\"Java\"); // new object"
            },
            {
                "id": 2,
                "title": "Common String Methods",
                "description": "String has many useful methods like length, charAt, substring, toUpperCase, contains, replace, split and trim.",
                "example": "String s = \" Hello World \";\ns.length();          // 13\ns.trim();            // \"Hello World\"\ns.toUpperCase();     // \" HELLO WORLD \"\ns.trim().split(\" \"); // [\"Hello\", \"World\"]\ns.contains(\"World\"); // true"
            },
            {
                "id": 3,
                "title": "Comparing Strings",
                "description": "== checks if two references point to the same object. equals() checks if the text is the same. Always use equals() for text.",
                "example": "String a = \"hi\";\nString b = new String(\"hi\");\nSystem.out.println(a == b);       // false\nSystem.out.println(a.equals(b));  // true\nSystem.out.println(\"HI\".equalsIgnoreCase(a)); // true"
            },
            {
                "id": 4,
                "title": "String Immutability",
                "description": "A String cannot be changed after it is created. Methods like concat or replace return a new String.",
                "example": "String s = \"Java\";\ns.concat(\" Rocks\");\nSystem.out.println(s); // Java\n\ns = s.concat(\" Rocks\");\nSystem.out.println(s); // Java Rocks"
            },
            {
                "id": 5,
                "title": "StringBuilder",
                "description": "StringBuilder is mutable, so it is much faster when you change text many times, for example inside a loop.",
                "example": "StringBuilder sb = new StringBuilder();\nfor (int i = 1; i <= 3; i++) {\n    sb.append(i).append(\",\");\n}\nsb.reverse();\nSystem.out.println(sb); // ,3,2,1"
            }
        ],
        "quiz": [
            {
                "question": "Which method should you use to compare the text of two Strings?",
                "options": [
                    "==",
                    "equals()",
                    "compare()"
                ],
                "answer": "equals()"
            },
            {
                "question": "Why is StringBuilder preferred in loops?",
                "options": [
                    "It is immutable",
                    "It is mutable, so it does not create a new object every time",
                    "It uses less syntax"
                ],
                "answer": "It is mutable, so it does not create a new object every time"
            },
            {
                "question": "What does \"Java\".charAt(1) return?",
                "options": [
                    "J",
                    "a",
                    "v"
                ],
                "answer": "a"
            }
        ],
        "practice": [
            {
                "task": "Check if a word is a palindrome, for example madam.",
                "hint": "Compare the word with new StringBuilder(word).reverse().toString()."
            },
            {
                "task": "Count the vowels in a sentence.",
                "hint": "Loop with charAt and check \"aeiouAEIOU\".indexOf(ch) != -1."
            }
        ]
    },
    {
        "id": 8,
        "title": "Methods",
        "description": "Organize code into reusable methods with parameters, return values and overloading.",
        "topics": [
            {
                "id": 1,
                "title": "Defining and Calling Methods",
                "description": "A method has a return type, a name, parameters and a body. Call it by name with arguments.",
                "example": "static int add(int a, int b) {\n    return a + b;\n}\n\nint sum = add(5, 3); // 8"
            },
            {
                "id": 2,
                "title": "void Methods",
                "description": "A void method does not return a value. It just performs an action.",
                "example": "static void greet(String name) {\n    System.out.println(\"Hello, \" + name);\n}"
            },
            {
                "id": 3,
                "title": "Pass by Value",
                "description": "Java always passes a copy of the value. For objects, the copy is of the reference, so the method can change the object's fields but not replace the caller's reference.",
                "example": "static void change(int x) { x = 100; }\n\nint n = 5;\nchange(n);\nSystem.out.println(n); // still 5"
            },
            {
                "id": 4,
                "title": "Method Overloading",
                "description": "Several methods can share a name if their parameter lists are different.",
                "example": "static int area(int side) { return side * side; }\nstatic int area(int l, int w) { return l * w; }\nstatic double area(double r) { return Math.PI * r * r; }"
            },
            {
                "id": 5,
                "title": "Variable Arguments (varargs)",
                "description": "Type... lets a method take any number of arguments, which arrive as an array.",
                "example": "static int sum(int... nums) {\n    int total = 0;\n    for (int n : nums) total += n;\n    return total;\n}\n\nsum(1, 2, 3, 4); // 10"
            },
            {
                "id": 6,
                "title": "Recursion",
                "description": "A recursive method calls itself. It needs a base case to stop.",
                "example": "static int factorial(int n) {\n    if (n <= 1) return 1;      // base case\n    return n * factorial(n - 1);\n}"
            }
        ],
        "quiz": [
            {
                "question": "What is method overloading?",
                "options": [
                    "Same name, different parameter lists",
                    "Same name in parent and child class",
                    "Calling a method too many times"
                ],
                "answer": "Same name, different parameter lists"
            },
            {
                "question": "What does every recursive method need to avoid running forever?",
                "options": [
                    "A loop",
                    "A base case",
                    "A return type of void"
                ],
                "answer": "A base case"
            },
            {
                "question": "Java passes arguments by…",
                "options": [
                    "Reference",
                    "Value",
                    "Pointer"
                ],
                "answer": "Value"
            }
        ],
        "practice": [
            {
                "task": "Write a method isPrime(int n) that returns true if n is prime.",
                "hint": "Check divisibility from 2 up to Math.sqrt(n)."
            },
            {
                "task": "Write a recursive method that returns the nth Fibonacci number.",
                "hint": "fib(n) = fib(n - 1) + fib(n - 2), with fib(0) = 0 and fib(1) = 1."
            }
        ]
    },
    {
        "id": 9,
        "title": "Classes & Objects",
        "description": "Start object-oriented programming with classes, objects, constructors, this and static.",
        "topics": [
            {
                "id": 1,
                "title": "Class and Object",
                "description": "A class is a blueprint that defines fields (data) and methods (behavior). An object is an instance created from that blueprint.",
                "example": "class Car {\n    String brand;\n    int speed;\n\n    void drive() {\n        System.out.println(brand + \" is driving\");\n    }\n}\n\nCar c = new Car();\nc.brand = \"Tata\";\nc.drive();"
            },
            {
                "id": 2,
                "title": "Constructors",
                "description": "A constructor runs when an object is created. It has the same name as the class and no return type.",
                "example": "class Car {\n    String brand;\n\n    Car(String brand) {\n        this.brand = brand;\n    }\n}\n\nCar c = new Car(\"Mahindra\");"
            },
            {
                "id": 3,
                "title": "The this Keyword",
                "description": "this refers to the current object. It separates fields from parameters with the same name and can call another constructor.",
                "example": "class Point {\n    int x, y;\n    Point() { this(0, 0); }\n    Point(int x, int y) {\n        this.x = x;\n        this.y = y;\n    }\n}"
            },
            {
                "id": 4,
                "title": "static Members",
                "description": "static fields and methods belong to the class, not to each object. All objects share one copy.",
                "example": "class Student {\n    static int count = 0;\n    Student() { count++; }\n}\n\nnew Student();\nnew Student();\nSystem.out.println(Student.count); // 2"
            },
            {
                "id": 5,
                "title": "Access Modifiers",
                "description": "private: only inside the class. default (no keyword): same package. protected: same package and subclasses. public: everywhere.",
                "example": "public class Account {\n    private double balance;   // hidden\n    public void deposit(double amt) { balance += amt; }\n}"
            },
            {
                "id": 6,
                "title": "toString()",
                "description": "Override toString() to control how an object is printed.",
                "example": "class Book {\n    String title = \"Java Basics\";\n\n    @Override\n    public String toString() {\n        return \"Book: \" + title;\n    }\n}\n\nSystem.out.println(new Book()); // Book: Java Basics"
            }
        ],
        "quiz": [
            {
                "question": "What is an object?",
                "options": [
                    "A blueprint",
                    "An instance of a class",
                    "A method"
                ],
                "answer": "An instance of a class"
            },
            {
                "question": "Which keyword refers to the current object?",
                "options": [
                    "self",
                    "this",
                    "super"
                ],
                "answer": "this"
            },
            {
                "question": "A static field is shared by…",
                "options": [
                    "Only the first object",
                    "All objects of the class",
                    "No objects"
                ],
                "answer": "All objects of the class"
            }
        ],
        "practice": [
            {
                "task": "Create a Student class with name, roll number and marks, a constructor and a display method.",
                "hint": "Use this.name = name inside the constructor."
            },
            {
                "task": "Count how many objects of a class have been created.",
                "hint": "Use a static counter that the constructor increments."
            }
        ]
    },
    {
        "id": 10,
        "title": "Encapsulation & Inheritance",
        "description": "Protect data with encapsulation and reuse code through inheritance.",
        "topics": [
            {
                "id": 1,
                "title": "Encapsulation",
                "description": "Keep fields private and expose them through public getter and setter methods, so the class controls how its data changes.",
                "example": "class Account {\n    private double balance;\n\n    public double getBalance() { return balance; }\n\n    public void deposit(double amt) {\n        if (amt > 0) balance += amt;\n    }\n}"
            },
            {
                "id": 2,
                "title": "Inheritance with extends",
                "description": "A child class inherits fields and methods from a parent class using extends. Java supports single inheritance of classes.",
                "example": "class Animal {\n    void eat() { System.out.println(\"Eating\"); }\n}\n\nclass Dog extends Animal {\n    void bark() { System.out.println(\"Barking\"); }\n}\n\nDog d = new Dog();\nd.eat();  // inherited\nd.bark();"
            },
            {
                "id": 3,
                "title": "The super Keyword",
                "description": "super calls the parent's constructor or methods. super(...) must be the first line in a child constructor.",
                "example": "class Person {\n    String name;\n    Person(String name) { this.name = name; }\n}\n\nclass Employee extends Person {\n    double salary;\n    Employee(String name, double salary) {\n        super(name);\n        this.salary = salary;\n    }\n}"
            },
            {
                "id": 4,
                "title": "Method Overriding",
                "description": "A child class can give its own version of a parent method with the same signature. @Override asks the compiler to check it.",
                "example": "class Animal {\n    void sound() { System.out.println(\"Some sound\"); }\n}\n\nclass Cat extends Animal {\n    @Override\n    void sound() { System.out.println(\"Meow\"); }\n}"
            },
            {
                "id": 5,
                "title": "Types of Inheritance",
                "description": "Java classes support single, multilevel and hierarchical inheritance. Multiple inheritance of classes is not allowed, but a class can implement many interfaces.",
                "example": "class A { }\nclass B extends A { }   // single\nclass C extends B { }   // multilevel\nclass D extends A { }   // hierarchical (B and D)\n// class E extends A, B { } // not allowed"
            },
            {
                "id": 6,
                "title": "final Classes and Methods",
                "description": "A final class cannot be extended. A final method cannot be overridden.",
                "example": "final class Utility { }\n// class MyUtil extends Utility { } // error\n\nclass Base {\n    final void show() { }\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which keyword is used to inherit a class?",
                "options": [
                    "implements",
                    "extends",
                    "inherits"
                ],
                "answer": "extends"
            },
            {
                "question": "Does Java allow a class to extend two classes?",
                "options": [
                    "Yes",
                    "No"
                ],
                "answer": "No"
            },
            {
                "question": "What is the main idea of encapsulation?",
                "options": [
                    "Hiding data behind methods",
                    "Creating many objects",
                    "Using many classes"
                ],
                "answer": "Hiding data behind methods"
            }
        ],
        "practice": [
            {
                "task": "Create a BankAccount class with private balance and methods to deposit and withdraw safely.",
                "hint": "Reject negative amounts and withdrawals bigger than the balance."
            },
            {
                "task": "Create Vehicle, Car and Bike classes where Car and Bike override a describe() method.",
                "hint": "Use extends and @Override."
            }
        ]
    },
    {
        "id": 11,
        "title": "Polymorphism & Abstraction",
        "description": "Write flexible code with polymorphism, abstract classes and interfaces.",
        "topics": [
            {
                "id": 1,
                "title": "Polymorphism",
                "description": "One reference type can point to objects of different classes. The method that runs depends on the actual object (runtime polymorphism).",
                "example": "Animal a = new Dog();\na.sound(); // Dog's sound()\n\na = new Cat();\na.sound(); // Cat's sound()"
            },
            {
                "id": 2,
                "title": "Compile-time vs Runtime Polymorphism",
                "description": "Method overloading is decided at compile time. Method overriding is decided at runtime.",
                "example": "// compile time (overloading)\nprint(10);\nprint(\"ten\");\n\n// runtime (overriding)\nShape s = new Circle();\ns.draw();"
            },
            {
                "id": 3,
                "title": "Abstract Classes",
                "description": "An abstract class cannot be instantiated. It can have abstract methods (no body) that subclasses must implement, plus normal methods.",
                "example": "abstract class Shape {\n    abstract double area();\n    void info() { System.out.println(\"Area: \" + area()); }\n}\n\nclass Square extends Shape {\n    double side = 4;\n    double area() { return side * side; }\n}"
            },
            {
                "id": 4,
                "title": "Interfaces",
                "description": "An interface defines what a class must do. A class implements it and can implement many interfaces.",
                "example": "interface Payable {\n    void pay(double amount);\n}\n\nclass UpiPayment implements Payable {\n    public void pay(double amount) {\n        System.out.println(\"Paid \" + amount + \" via UPI\");\n    }\n}"
            },
            {
                "id": 5,
                "title": "Default and Static Interface Methods",
                "description": "Since Java 8, interfaces can have default methods with a body and static helper methods.",
                "example": "interface Greeter {\n    String name();\n    default void greet() {\n        System.out.println(\"Hello, \" + name());\n    }\n}"
            },
            {
                "id": 6,
                "title": "Abstract Class vs Interface",
                "description": "Use an abstract class for closely related classes that share code and state. Use an interface for a capability that unrelated classes can share.",
                "example": "abstract class Employee { }      // shared fields + code\ninterface Exportable { }         // capability\n\nclass Manager extends Employee implements Exportable { }"
            }
        ],
        "quiz": [
            {
                "question": "Can you create an object of an abstract class with new?",
                "options": [
                    "Yes",
                    "No"
                ],
                "answer": "No"
            },
            {
                "question": "Which keyword does a class use to use an interface?",
                "options": [
                    "extends",
                    "implements",
                    "uses"
                ],
                "answer": "implements"
            },
            {
                "question": "Method overriding is an example of…",
                "options": [
                    "Compile-time polymorphism",
                    "Runtime polymorphism",
                    "Encapsulation"
                ],
                "answer": "Runtime polymorphism"
            }
        ],
        "practice": [
            {
                "task": "Create an abstract Shape class with an abstract area() method and implement Circle and Rectangle.",
                "hint": "Store them in a Shape[] array and print each area in a loop."
            },
            {
                "task": "Create a Payment interface with UPI, Card and Cash implementations.",
                "hint": "Call pay() through a Payment reference to see polymorphism."
            }
        ]
    },
    {
        "id": 12,
        "title": "Exception Handling",
        "description": "Handle runtime errors gracefully with try, catch, finally, throw, throws and custom exceptions.",
        "topics": [
            {
                "id": 1,
                "title": "What is an Exception?",
                "description": "An exception is an error event that stops normal program flow, such as dividing by zero or reading a missing file.",
                "example": "int a = 10 / 0; // ArithmeticException\nString s = null;\ns.length();     // NullPointerException"
            },
            {
                "id": 2,
                "title": "try-catch",
                "description": "Put risky code in try. If an exception happens, the matching catch block handles it and the program continues.",
                "example": "try {\n    int result = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.println(\"Cannot divide by zero\");\n}"
            },
            {
                "id": 3,
                "title": "finally",
                "description": "The finally block always runs, whether an exception happened or not. It is used for cleanup.",
                "example": "try {\n    System.out.println(\"Working\");\n} catch (Exception e) {\n    System.out.println(\"Error\");\n} finally {\n    System.out.println(\"Always runs\");\n}"
            },
            {
                "id": 4,
                "title": "Checked vs Unchecked Exceptions",
                "description": "Checked exceptions (like IOException) must be handled or declared, or the code won't compile. Unchecked exceptions (RuntimeException and its subclasses) do not have to be.",
                "example": "// checked: must handle or declare\nFileReader fr = new FileReader(\"data.txt\");\n\n// unchecked: compiles, may fail at runtime\nint[] a = new int[2];\na[5] = 1;"
            },
            {
                "id": 5,
                "title": "throw and throws",
                "description": "throw raises an exception yourself. throws in a method signature says the method may pass an exception to its caller.",
                "example": "static void withdraw(double amt) throws IllegalArgumentException {\n    if (amt <= 0) {\n        throw new IllegalArgumentException(\"Amount must be positive\");\n    }\n}"
            },
            {
                "id": 6,
                "title": "Custom Exceptions and try-with-resources",
                "description": "Extend Exception to create your own exception type. try-with-resources closes files and connections automatically.",
                "example": "class InsufficientBalanceException extends Exception {\n    InsufficientBalanceException(String msg) { super(msg); }\n}\n\ntry (BufferedReader br = new BufferedReader(new FileReader(\"a.txt\"))) {\n    System.out.println(br.readLine());\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which block always runs after try-catch?",
                "options": [
                    "catch",
                    "finally",
                    "throw"
                ],
                "answer": "finally"
            },
            {
                "question": "Which of these is a checked exception?",
                "options": [
                    "NullPointerException",
                    "IOException",
                    "ArithmeticException"
                ],
                "answer": "IOException"
            },
            {
                "question": "Which keyword is used to raise an exception yourself?",
                "options": [
                    "throws",
                    "throw",
                    "raise"
                ],
                "answer": "throw"
            }
        ],
        "practice": [
            {
                "task": "Read two numbers and divide them, handling division by zero and invalid input.",
                "hint": "Catch ArithmeticException and NumberFormatException separately."
            },
            {
                "task": "Create an InsufficientBalanceException and throw it when a withdrawal is too large.",
                "hint": "class InsufficientBalanceException extends Exception."
            }
        ]
    },
    {
        "id": 13,
        "title": "Collections Framework",
        "description": "Store and manage groups of objects with List, Set, Map and their implementations.",
        "topics": [
            {
                "id": 1,
                "title": "Collections Overview",
                "description": "The Collections Framework gives ready-made data structures. List keeps order and allows duplicates. Set has no duplicates. Map stores key-value pairs.",
                "example": "List<String> list = new ArrayList<>();\nSet<Integer> set = new HashSet<>();\nMap<String, Integer> map = new HashMap<>();"
            },
            {
                "id": 2,
                "title": "ArrayList",
                "description": "A resizable array. Fast to read by index; grows automatically.",
                "example": "List<String> fruits = new ArrayList<>();\nfruits.add(\"Apple\");\nfruits.add(\"Mango\");\nfruits.get(0);        // Apple\nfruits.remove(\"Apple\");\nfruits.size();        // 1"
            },
            {
                "id": 3,
                "title": "LinkedList",
                "description": "A doubly linked list. Fast to add or remove at the start and end; slower to read by index.",
                "example": "LinkedList<Integer> q = new LinkedList<>();\nq.addFirst(1);\nq.addLast(2);\nq.removeFirst(); // 1"
            },
            {
                "id": 4,
                "title": "HashSet and TreeSet",
                "description": "HashSet stores unique items with no order. TreeSet stores unique items in sorted order.",
                "example": "Set<String> tags = new HashSet<>(List.of(\"java\", \"sql\", \"java\"));\nSystem.out.println(tags.size()); // 2\n\nSet<Integer> sorted = new TreeSet<>(List.of(5, 1, 3));\nSystem.out.println(sorted); // [1, 3, 5]"
            },
            {
                "id": 5,
                "title": "HashMap",
                "description": "Stores key-value pairs. Keys are unique; putting an existing key replaces its value.",
                "example": "Map<String, Integer> stock = new HashMap<>();\nstock.put(\"pen\", 10);\nstock.put(\"book\", 5);\nstock.get(\"pen\");             // 10\nstock.getOrDefault(\"bag\", 0); // 0\n\nfor (Map.Entry<String, Integer> e : stock.entrySet()) {\n    System.out.println(e.getKey() + \" = \" + e.getValue());\n}"
            },
            {
                "id": 6,
                "title": "Sorting with Comparable and Comparator",
                "description": "Comparable gives a class its natural order. Comparator defines a custom order without changing the class.",
                "example": "List<Student> list = new ArrayList<>(students);\nlist.sort(Comparator.comparing(Student::getMarks).reversed());\n\nCollections.sort(names); // natural (alphabetical) order"
            }
        ],
        "quiz": [
            {
                "question": "Which collection does not allow duplicate elements?",
                "options": [
                    "ArrayList",
                    "HashSet",
                    "LinkedList"
                ],
                "answer": "HashSet"
            },
            {
                "question": "Which collection stores key-value pairs?",
                "options": [
                    "List",
                    "Set",
                    "Map"
                ],
                "answer": "Map"
            },
            {
                "question": "Which Set keeps its elements sorted?",
                "options": [
                    "HashSet",
                    "TreeSet",
                    "LinkedHashSet"
                ],
                "answer": "TreeSet"
            }
        ],
        "practice": [
            {
                "task": "Count how many times each word appears in a sentence.",
                "hint": "Use a HashMap<String, Integer> and getOrDefault(word, 0) + 1."
            },
            {
                "task": "Remove duplicates from a list of numbers while keeping their original order.",
                "hint": "new ArrayList<>(new LinkedHashSet<>(list))."
            }
        ]
    },
    {
        "id": 14,
        "title": "Generics",
        "description": "Write type-safe, reusable classes and methods with generics.",
        "topics": [
            {
                "id": 1,
                "title": "Why Generics?",
                "description": "Generics let the compiler check types, so you avoid casts and ClassCastException at runtime.",
                "example": "List names = new ArrayList();        // raw type, no checks\nList<String> safe = new ArrayList<>(); // only Strings allowed\nsafe.add(\"Asha\");\n// safe.add(10); // compile error"
            },
            {
                "id": 2,
                "title": "Generic Classes",
                "description": "A class with a type parameter like <T> can work with any type chosen when it is used.",
                "example": "class Box<T> {\n    private T value;\n    void set(T value) { this.value = value; }\n    T get() { return value; }\n}\n\nBox<Integer> b = new Box<>();\nb.set(42);"
            },
            {
                "id": 3,
                "title": "Generic Methods",
                "description": "A method can declare its own type parameter before the return type.",
                "example": "static <T> void printAll(List<T> items) {\n    for (T item : items) {\n        System.out.println(item);\n    }\n}"
            },
            {
                "id": 4,
                "title": "Bounded Types",
                "description": "<T extends Number> limits T to Number or its subclasses, so you can call Number methods on it.",
                "example": "static <T extends Number> double sum(List<T> nums) {\n    double total = 0;\n    for (T n : nums) total += n.doubleValue();\n    return total;\n}"
            },
            {
                "id": 5,
                "title": "Wildcards",
                "description": "? means an unknown type. ? extends T reads values of T or its subtypes; ? super T accepts T or its supertypes.",
                "example": "static void show(List<?> list) { }\nstatic double total(List<? extends Number> nums) { return 0; }\nstatic void addInts(List<? super Integer> list) { list.add(1); }"
            }
        ],
        "quiz": [
            {
                "question": "What is the main benefit of generics?",
                "options": [
                    "Faster programs",
                    "Type safety checked at compile time",
                    "Less memory"
                ],
                "answer": "Type safety checked at compile time"
            },
            {
                "question": "What does <T extends Number> mean?",
                "options": [
                    "T can be any type",
                    "T must be Number or a subclass of it",
                    "T must be a String"
                ],
                "answer": "T must be Number or a subclass of it"
            }
        ],
        "practice": [
            {
                "task": "Create a generic Pair<K, V> class with getKey() and getValue().",
                "hint": "class Pair<K, V> { private K key; private V value; }"
            },
            {
                "task": "Write a generic method that returns the largest element in a list.",
                "hint": "<T extends Comparable<T>> T max(List<T> list)."
            }
        ]
    },
    {
        "id": 15,
        "title": "Lambdas & Streams",
        "description": "Write concise functional-style code with lambda expressions, method references and the Stream API.",
        "topics": [
            {
                "id": 1,
                "title": "Lambda Expressions",
                "description": "A lambda is a short anonymous function: (parameters) -> expression. It implements a functional interface.",
                "example": "Runnable r = () -> System.out.println(\"Running\");\nComparator<String> byLength = (a, b) -> a.length() - b.length();"
            },
            {
                "id": 2,
                "title": "Functional Interfaces",
                "description": "An interface with exactly one abstract method. Common ones: Predicate (test), Function (apply), Consumer (accept), Supplier (get).",
                "example": "Predicate<Integer> isEven = n -> n % 2 == 0;\nFunction<String, Integer> len = s -> s.length();\nConsumer<String> print = s -> System.out.println(s);\nSupplier<Double> random = () -> Math.random();"
            },
            {
                "id": 3,
                "title": "Method References",
                "description": "A shorter way to write a lambda that only calls an existing method, using ::.",
                "example": "names.forEach(System.out::println);\nnames.stream().map(String::toUpperCase);"
            },
            {
                "id": 4,
                "title": "Stream Basics: filter, map, collect",
                "description": "A stream processes a collection step by step. filter keeps matching items, map transforms them, and collect gathers the result.",
                "example": "List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);\nList<Integer> evenSquares = nums.stream()\n    .filter(n -> n % 2 == 0)\n    .map(n -> n * n)\n    .collect(Collectors.toList()); // [4, 16, 36]"
            },
            {
                "id": 5,
                "title": "reduce, count and sorted",
                "description": "reduce combines all items into one value. count counts them. sorted orders them.",
                "example": "int sum = nums.stream().reduce(0, Integer::sum);\nlong bigOnes = nums.stream().filter(n -> n > 3).count();\nList<String> sorted = names.stream().sorted().toList();"
            },
            {
                "id": 6,
                "title": "Grouping with Collectors",
                "description": "Collectors.groupingBy groups items by a key, which is great for reports.",
                "example": "Map<String, List<Employee>> byDept = employees.stream()\n    .collect(Collectors.groupingBy(Employee::getDept));"
            }
        ],
        "quiz": [
            {
                "question": "Which stream operation keeps only elements that match a condition?",
                "options": [
                    "map",
                    "filter",
                    "reduce"
                ],
                "answer": "filter"
            },
            {
                "question": "How many abstract methods does a functional interface have?",
                "options": [
                    "Zero",
                    "Exactly one",
                    "Any number"
                ],
                "answer": "Exactly one"
            },
            {
                "question": "What does String::toUpperCase represent?",
                "options": [
                    "A method reference",
                    "A static field",
                    "A constructor call"
                ],
                "answer": "A method reference"
            }
        ],
        "practice": [
            {
                "task": "From a list of names, get the names longer than 4 letters in uppercase and sorted.",
                "hint": "stream().filter(...).map(String::toUpperCase).sorted().toList()."
            },
            {
                "task": "Find the average salary of employees in each department.",
                "hint": "groupingBy(Employee::getDept, averagingDouble(Employee::getSalary))."
            }
        ]
    },
    {
        "id": 16,
        "title": "File Handling",
        "description": "Read and write files with java.io and the modern java.nio.file API.",
        "topics": [
            {
                "id": 1,
                "title": "The File Class",
                "description": "File represents a path. You can check if it exists, create it, or delete it.",
                "example": "File f = new File(\"notes.txt\");\nif (!f.exists()) {\n    f.createNewFile();\n}\nSystem.out.println(f.getAbsolutePath());"
            },
            {
                "id": 2,
                "title": "Writing with FileWriter",
                "description": "FileWriter writes text to a file. Pass true as the second argument to append instead of overwrite.",
                "example": "try (FileWriter fw = new FileWriter(\"notes.txt\", true)) {\n    fw.write(\"New line\\n\");\n}"
            },
            {
                "id": 3,
                "title": "Reading with BufferedReader",
                "description": "BufferedReader reads text efficiently, one line at a time.",
                "example": "try (BufferedReader br = new BufferedReader(new FileReader(\"notes.txt\"))) {\n    String line;\n    while ((line = br.readLine()) != null) {\n        System.out.println(line);\n    }\n}"
            },
            {
                "id": 4,
                "title": "java.nio.file.Files",
                "description": "The Files class makes common tasks one line: read all lines, write lines, copy and delete.",
                "example": "Path path = Path.of(\"notes.txt\");\nList<String> lines = Files.readAllLines(path);\nFiles.writeString(path, \"Hello\\n\", StandardOpenOption.APPEND);"
            },
            {
                "id": 5,
                "title": "Reading User Input with Scanner",
                "description": "Scanner reads input from the keyboard or a file.",
                "example": "Scanner sc = new Scanner(System.in);\nSystem.out.print(\"Enter name: \");\nString name = sc.nextLine();\nSystem.out.print(\"Enter age: \");\nint age = sc.nextInt();"
            }
        ],
        "quiz": [
            {
                "question": "How do you make FileWriter add to a file instead of overwriting it?",
                "options": [
                    "new FileWriter(\"a.txt\", true)",
                    "new FileWriter(\"a.txt\", \"append\")",
                    "FileWriter.append(\"a.txt\")"
                ],
                "answer": "new FileWriter(\"a.txt\", true)"
            },
            {
                "question": "What does readLine() return at the end of the file?",
                "options": [
                    "An empty string",
                    "null",
                    "-1"
                ],
                "answer": "null"
            }
        ],
        "practice": [
            {
                "task": "Write a to-do app that saves tasks to a file and loads them when it starts.",
                "hint": "Use Files.readAllLines and Files.write."
            },
            {
                "task": "Count the number of lines, words and characters in a text file.",
                "hint": "Read line by line and use split(\"\\\\s+\") for words."
            }
        ]
    },
    {
        "id": 17,
        "title": "Multithreading",
        "description": "Run tasks at the same time with threads, synchronization and the ExecutorService.",
        "topics": [
            {
                "id": 1,
                "title": "What is a Thread?",
                "description": "A thread is a separate path of execution. Multiple threads let a program do several things at once, like downloading while showing progress.",
                "example": "System.out.println(Thread.currentThread().getName()); // main"
            },
            {
                "id": 2,
                "title": "Creating Threads",
                "description": "Create a thread by extending Thread or, preferably, by passing a Runnable. Call start(), not run(), to begin a new thread.",
                "example": "Thread t = new Thread(() -> {\n    for (int i = 1; i <= 3; i++) {\n        System.out.println(\"Worker \" + i);\n    }\n});\nt.start();"
            },
            {
                "id": 3,
                "title": "sleep and join",
                "description": "Thread.sleep pauses the current thread. join makes one thread wait for another to finish.",
                "example": "Thread t = new Thread(task);\nt.start();\nt.join(); // wait for t to finish\nThread.sleep(1000); // pause 1 second"
            },
            {
                "id": 4,
                "title": "Race Conditions and synchronized",
                "description": "When threads change shared data at the same time, results can be wrong. synchronized lets only one thread run that code at a time.",
                "example": "class Counter {\n    private int count = 0;\n    public synchronized void increment() {\n        count++;\n    }\n}"
            },
            {
                "id": 5,
                "title": "ExecutorService",
                "description": "A thread pool reuses a fixed number of threads to run many tasks, which is better than creating threads by hand.",
                "example": "ExecutorService pool = Executors.newFixedThreadPool(3);\nfor (int i = 1; i <= 5; i++) {\n    int id = i;\n    pool.submit(() -> System.out.println(\"Task \" + id));\n}\npool.shutdown();"
            },
            {
                "id": 6,
                "title": "CompletableFuture",
                "description": "CompletableFuture runs work in the background and lets you chain what happens when it finishes.",
                "example": "CompletableFuture.supplyAsync(() -> fetchPrice())\n    .thenApply(price -> price * 1.18)\n    .thenAccept(total -> System.out.println(\"Total: \" + total));"
            }
        ],
        "quiz": [
            {
                "question": "Which method starts a new thread?",
                "options": [
                    "run()",
                    "start()",
                    "execute()"
                ],
                "answer": "start()"
            },
            {
                "question": "What does synchronized prevent?",
                "options": [
                    "Compilation errors",
                    "Several threads running the same code on shared data at once",
                    "Memory leaks"
                ],
                "answer": "Several threads running the same code on shared data at once"
            },
            {
                "question": "What does join() do?",
                "options": [
                    "Merges two threads",
                    "Waits for a thread to finish",
                    "Stops a thread"
                ],
                "answer": "Waits for a thread to finish"
            }
        ],
        "practice": [
            {
                "task": "Increment a shared counter 1000 times from two threads, first without and then with synchronized, and compare the results.",
                "hint": "Use join() on both threads before printing the count."
            },
            {
                "task": "Use an ExecutorService with 3 threads to process 10 tasks.",
                "hint": "Executors.newFixedThreadPool(3), then submit and shutdown."
            }
        ]
    },
    {
        "id": 18,
        "title": "JDBC",
        "description": "Connect Java to a relational database and run SQL queries safely with JDBC.",
        "topics": [
            {
                "id": 1,
                "title": "What is JDBC?",
                "description": "JDBC (Java Database Connectivity) is the standard API to connect Java programs to databases like MySQL and PostgreSQL. Each database provides a driver.",
                "example": "Java App -> JDBC API -> JDBC Driver -> Database"
            },
            {
                "id": 2,
                "title": "Connecting to a Database",
                "description": "Add the database driver to your project, then open a Connection with a URL, username and password.",
                "example": "String url = \"jdbc:mysql://localhost:3306/college\";\ntry (Connection con = DriverManager.getConnection(url, \"root\", \"password\")) {\n    System.out.println(\"Connected!\");\n}"
            },
            {
                "id": 3,
                "title": "PreparedStatement",
                "description": "PreparedStatement uses ? placeholders for values. It is faster for repeated queries and prevents SQL injection.",
                "example": "String sql = \"INSERT INTO students (name, marks) VALUES (?, ?)\";\ntry (PreparedStatement ps = con.prepareStatement(sql)) {\n    ps.setString(1, \"Asha\");\n    ps.setInt(2, 88);\n    ps.executeUpdate();\n}"
            },
            {
                "id": 4,
                "title": "Reading Results with ResultSet",
                "description": "executeQuery returns a ResultSet. Move through rows with next() and read columns by name.",
                "example": "String sql = \"SELECT name, marks FROM students WHERE marks > ?\";\ntry (PreparedStatement ps = con.prepareStatement(sql)) {\n    ps.setInt(1, 75);\n    ResultSet rs = ps.executeQuery();\n    while (rs.next()) {\n        System.out.println(rs.getString(\"name\") + \" \" + rs.getInt(\"marks\"));\n    }\n}"
            },
            {
                "id": 5,
                "title": "Transactions",
                "description": "Turn off auto-commit to group several statements. commit saves them all; rollback undoes them all if something fails.",
                "example": "con.setAutoCommit(false);\ntry {\n    debit.executeUpdate();\n    credit.executeUpdate();\n    con.commit();\n} catch (SQLException e) {\n    con.rollback();\n}"
            },
            {
                "id": 6,
                "title": "From JDBC to Spring Boot",
                "description": "Plain JDBC needs a lot of repeated code. Spring Boot with Spring Data JPA builds on JDBC and removes most of it, which is the next step after Core Java.",
                "example": "// Spring Data JPA (next course)\ninterface StudentRepository extends JpaRepository<Student, Long> {\n    List<Student> findByMarksGreaterThan(int marks);\n}"
            }
        ],
        "quiz": [
            {
                "question": "Why should you use PreparedStatement instead of building SQL with string concatenation?",
                "options": [
                    "It prevents SQL injection",
                    "It needs no database",
                    "It returns HTML"
                ],
                "answer": "It prevents SQL injection"
            },
            {
                "question": "Which method moves a ResultSet to the next row?",
                "options": [
                    "move()",
                    "next()",
                    "fetch()"
                ],
                "answer": "next()"
            },
            {
                "question": "Which method undoes all changes in the current transaction?",
                "options": [
                    "commit()",
                    "rollback()",
                    "close()"
                ],
                "answer": "rollback()"
            }
        ],
        "practice": [
            {
                "task": "Build a small console app that can add, list, update and delete students in a MySQL table.",
                "hint": "Use one PreparedStatement per operation and try-with-resources."
            },
            {
                "task": "Transfer money between two accounts inside a transaction.",
                "hint": "setAutoCommit(false), two updates, then commit or rollback."
            }
        ]
    }
]
