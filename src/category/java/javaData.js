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
    }
]
