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
    },
    {
        "id": 2,
        "title": "Selectors",
        "description": "Learn how to target HTML elements with element, class, ID, group, combinator and attribute selectors.",
        "topics": [
            {
                "id": 1,
                "title": "Element Selector",
                "description": "Selects all elements of a given tag name.",
                "example": "p {\n  color: #333;\n}"
            },
            {
                "id": 2,
                "title": "Class Selector",
                "description": "Selects all elements with a given class. Starts with a dot (.). A class can be used on many elements.",
                "example": "<p class=\"note\">Remember this</p>\n\n.note {\n  background: lightyellow;\n}"
            },
            {
                "id": 3,
                "title": "ID Selector",
                "description": "Selects the one element with a given id. Starts with a hash (#). An id must be unique on the page.",
                "example": "<div id=\"header\">My Site</div>\n\n#header {\n  padding: 20px;\n}"
            },
            {
                "id": 4,
                "title": "Universal and Group Selectors",
                "description": "* selects every element. A comma groups several selectors so they share the same styles.",
                "example": "* {\n  margin: 0;\n  box-sizing: border-box;\n}\n\nh1, h2, h3 {\n  font-family: Georgia, serif;\n}"
            },
            {
                "id": 5,
                "title": "Combinators",
                "description": "Combinators select elements based on their relationship: descendant (space), child (>), adjacent sibling (+) and general sibling (~).",
                "example": "nav a { }        /* any <a> inside nav */\nul > li { }      /* direct children only */\nh2 + p { }       /* first <p> right after h2 */\nh2 ~ p { }       /* all <p> after h2 */"
            },
            {
                "id": 6,
                "title": "Attribute Selectors",
                "description": "Select elements based on their attributes or attribute values.",
                "example": "input[type=\"email\"] {\n  border: 1px solid blue;\n}\n\na[href^=\"https\"] {\n  color: green;\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which symbol is used for a class selector?",
                "options": [
                    "#",
                    ".",
                    "*"
                ],
                "answer": "."
            },
            {
                "question": "What does the selector ul > li select?",
                "options": [
                    "All li elements on the page",
                    "li elements that are direct children of ul",
                    "The first li inside ul"
                ],
                "answer": "li elements that are direct children of ul"
            },
            {
                "question": "How many elements should share the same id?",
                "options": [
                    "Only one",
                    "Any number",
                    "Up to two"
                ],
                "answer": "Only one"
            }
        ],
        "practice": [
            {
                "task": "Make every link inside a <nav> white and every other link blue.",
                "hint": "Use a descendant selector like nav a."
            },
            {
                "task": "Give all inputs of type password a red border.",
                "hint": "Use input[type=\"password\"]."
            }
        ]
    }
]
