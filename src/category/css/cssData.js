export let cssCourse = [
    {
        "id": 1,
        "title": "Introduction",
        "description": "Learn what CSS is, why it is used, and the three ways to add CSS to an HTML page.",
        "topics": [
            {
                "id": 1,
                "title": "What is CSS?",
                "description": "CSS (Cascading Style Sheets) is the language used to style HTML. It controls colors, fonts, spacing, layout and how a page looks on different screen sizes.",
                "example": "h1 {\n  color: blue;\n  font-size: 32px;\n}"
            },
            {
                "id": 2,
                "title": "CSS Syntax",
                "description": "A CSS rule has a selector and a declaration block. Each declaration is a property and a value separated by a colon and ending with a semicolon.",
                "example": "selector {\n  property: value;\n}\n\np {\n  color: gray;\n  line-height: 1.6;\n}"
            },
            {
                "id": 3,
                "title": "Inline CSS",
                "description": "Inline CSS is written directly on an element using the style attribute. It is quick but hard to maintain, so use it rarely.",
                "example": "<p style=\"color: red; font-weight: bold;\">Warning!</p>"
            },
            {
                "id": 4,
                "title": "Internal CSS",
                "description": "Internal CSS is written inside a <style> tag in the <head> of the page. It applies only to that one page.",
                "example": "<head>\n  <style>\n    body { background: #f5f5f5; }\n    h1 { color: teal; }\n  </style>\n</head>"
            },
            {
                "id": 5,
                "title": "External CSS",
                "description": "External CSS is written in a separate .css file and linked with a <link> tag. This is the recommended way because one file can style the whole website.",
                "example": "<!-- index.html -->\n<link rel=\"stylesheet\" href=\"style.css\">\n\n/* style.css */\nbody {\n  font-family: Arial, sans-serif;\n}"
            },
            {
                "id": 6,
                "title": "CSS Comments",
                "description": "Comments explain your code and are ignored by the browser. CSS comments start with /* and end with */.",
                "example": "/* Main heading style */\nh1 {\n  color: navy; /* dark blue */\n}"
            }
        ],
        "quiz": [
            {
                "question": "What does CSS stand for?",
                "options": [
                    "Creative Style Sheets",
                    "Cascading Style Sheets",
                    "Computer Style Sheets"
                ],
                "answer": "Cascading Style Sheets"
            },
            {
                "question": "Which is the recommended way to add CSS to a website?",
                "options": [
                    "Inline CSS",
                    "Internal CSS",
                    "External CSS"
                ],
                "answer": "External CSS"
            },
            {
                "question": "Which tag is used to link an external CSS file?",
                "options": [
                    "<style>",
                    "<link>",
                    "<css>"
                ],
                "answer": "<link>"
            }
        ],
        "practice": [
            {
                "task": "Create index.html and style.css, link them, and change the page background color.",
                "hint": "Use <link rel=\"stylesheet\" href=\"style.css\"> inside <head>."
            },
            {
                "task": "Style the same paragraph using inline, internal and external CSS and see which one wins.",
                "hint": "Inline styles usually override internal and external styles."
            }
        ]
    }
]
