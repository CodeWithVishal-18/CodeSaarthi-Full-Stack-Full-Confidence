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
    }
]
