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
    },
    {
        "id": 3,
        "title": "Colors & Units",
        "description": "Learn the different ways to write colors and the units used for sizes in CSS.",
        "topics": [
            {
                "id": 1,
                "title": "Color Names and HEX",
                "description": "Colors can be written as names like red, or as HEX codes like #ff0000 where each pair is red, green and blue.",
                "example": "h1 { color: tomato; }\np { color: #333333; }\n.box { background: #0d6efd; }"
            },
            {
                "id": 2,
                "title": "RGB and RGBA",
                "description": "rgb() mixes red, green and blue from 0 to 255. rgba() adds an alpha value from 0 (transparent) to 1 (solid).",
                "example": ".overlay {\n  background: rgba(0, 0, 0, 0.5);\n}\n\n.text {\n  color: rgb(34, 139, 34);\n}"
            },
            {
                "id": 3,
                "title": "HSL",
                "description": "hsl() describes a color by hue (0-360), saturation (%) and lightness (%). It makes it easy to create lighter or darker shades.",
                "example": ".btn { background: hsl(210, 80%, 50%); }\n.btn:hover { background: hsl(210, 80%, 40%); }"
            },
            {
                "id": 4,
                "title": "Absolute Units",
                "description": "px is the most common absolute unit. It stays the same size no matter the parent or screen.",
                "example": ".card {\n  width: 300px;\n  border: 1px solid #ccc;\n}"
            },
            {
                "id": 5,
                "title": "Relative Units: %, em, rem",
                "description": "% is relative to the parent. em is relative to the element's font size. rem is relative to the root (html) font size, which makes it predictable.",
                "example": "html { font-size: 16px; }\n\nh1 { font-size: 2rem; }     /* 32px */\n.container { width: 80%; }\nbutton { padding: 0.5em 1em; }"
            },
            {
                "id": 6,
                "title": "Viewport Units",
                "description": "vw and vh are 1% of the viewport width and height. They are useful for full-screen sections.",
                "example": ".hero {\n  height: 100vh;\n  width: 100vw;\n}"
            }
        ],
        "quiz": [
            {
                "question": "What does the 'a' in rgba() control?",
                "options": [
                    "Angle",
                    "Transparency",
                    "Brightness"
                ],
                "answer": "Transparency"
            },
            {
                "question": "If the root font size is 16px, how big is 2rem?",
                "options": [
                    "16px",
                    "32px",
                    "2px"
                ],
                "answer": "32px"
            },
            {
                "question": "What does 100vh mean?",
                "options": [
                    "100% of the viewport height",
                    "100 pixels high",
                    "100% of the parent height"
                ],
                "answer": "100% of the viewport height"
            }
        ],
        "practice": [
            {
                "task": "Create a full-screen hero section with a semi-transparent dark overlay.",
                "hint": "Use height: 100vh and background: rgba(0, 0, 0, 0.6)."
            },
            {
                "task": "Set all headings with rem units so they scale when you change the html font size.",
                "hint": "Change html { font-size } and watch the headings resize."
            }
        ]
    },
    {
        "id": 4,
        "title": "Box Model",
        "description": "Every element is a rectangular box. Learn how content, padding, border and margin decide its size and spacing.",
        "topics": [
            {
                "id": 1,
                "title": "What is the Box Model?",
                "description": "Each box has four layers: content in the middle, then padding, then border, then margin on the outside.",
                "example": ".box {\n  width: 200px;      /* content */\n  padding: 20px;     /* inside space */\n  border: 2px solid; /* edge */\n  margin: 10px;      /* outside space */\n}"
            },
            {
                "id": 2,
                "title": "Padding",
                "description": "Padding is the space between the content and the border. It takes the element's background color.",
                "example": ".btn {\n  padding: 10px 20px; /* top-bottom left-right */\n}\n\n.card {\n  padding-top: 16px;\n}"
            },
            {
                "id": 3,
                "title": "Margin",
                "description": "Margin is the space outside the border that pushes other elements away. margin: 0 auto centers a block that has a width.",
                "example": ".container {\n  width: 800px;\n  margin: 0 auto; /* center horizontally */\n}"
            },
            {
                "id": 4,
                "title": "Border",
                "description": "A border has a width, a style and a color. border-radius rounds the corners.",
                "example": ".card {\n  border: 1px solid #ddd;\n  border-radius: 8px;\n}\n\n.avatar {\n  border-radius: 50%; /* circle */\n}"
            },
            {
                "id": 5,
                "title": "box-sizing",
                "description": "By default width covers only the content, so padding and border make the box bigger. box-sizing: border-box includes them in the width, which is easier to work with.",
                "example": "*, *::before, *::after {\n  box-sizing: border-box;\n}"
            },
            {
                "id": 6,
                "title": "Margin Collapse",
                "description": "When two vertical margins meet, they collapse into the larger one instead of adding up.",
                "example": "h1 { margin-bottom: 30px; }\np  { margin-top: 20px; }\n/* space between them is 30px, not 50px */"
            }
        ],
        "quiz": [
            {
                "question": "Which layer is between the content and the border?",
                "options": [
                    "Margin",
                    "Padding",
                    "Outline"
                ],
                "answer": "Padding"
            },
            {
                "question": "What does box-sizing: border-box do?",
                "options": [
                    "Removes the border",
                    "Includes padding and border in the width",
                    "Adds margin around the box"
                ],
                "answer": "Includes padding and border in the width"
            },
            {
                "question": "How do you center a block element that has a fixed width?",
                "options": [
                    "text-align: center",
                    "margin: 0 auto",
                    "padding: auto"
                ],
                "answer": "margin: 0 auto"
            }
        ],
        "practice": [
            {
                "task": "Build a card with 20px padding, a 1px gray border, rounded corners and center it on the page.",
                "hint": "Use a width, margin: 0 auto and border-radius."
            },
            {
                "task": "Make a circular profile picture.",
                "hint": "Give the image equal width and height and border-radius: 50%."
            }
        ]
    },
    {
        "id": 5,
        "title": "Typography",
        "description": "Style text with fonts, sizes, weights, spacing and alignment, and load web fonts.",
        "topics": [
            {
                "id": 1,
                "title": "font-family",
                "description": "Sets the font. Always list fallback fonts and end with a generic family like sans-serif.",
                "example": "body {\n  font-family: 'Segoe UI', Arial, sans-serif;\n}"
            },
            {
                "id": 2,
                "title": "font-size and font-weight",
                "description": "font-size sets the text size. font-weight sets how bold it is, from 100 to 900 or keywords like bold.",
                "example": "h1 {\n  font-size: 2.5rem;\n  font-weight: 700;\n}\n\n.light {\n  font-weight: 300;\n}"
            },
            {
                "id": 3,
                "title": "line-height and letter-spacing",
                "description": "line-height controls the space between lines. letter-spacing controls the space between characters.",
                "example": "p {\n  line-height: 1.6;\n}\n\n.label {\n  letter-spacing: 2px;\n  text-transform: uppercase;\n}"
            },
            {
                "id": 4,
                "title": "Text Alignment and Decoration",
                "description": "text-align aligns text left, right, center or justify. text-decoration adds or removes underlines.",
                "example": "h2 { text-align: center; }\n\na {\n  text-decoration: none;\n}\na:hover {\n  text-decoration: underline;\n}"
            },
            {
                "id": 5,
                "title": "Google Fonts",
                "description": "Web fonts like Google Fonts are loaded with a <link> tag and then used in font-family.",
                "example": "<link href=\"https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap\" rel=\"stylesheet\">\n\nbody {\n  font-family: 'Poppins', sans-serif;\n}"
            },
            {
                "id": 6,
                "title": "Text Overflow",
                "description": "Cut long text with an ellipsis (...) using white-space, overflow and text-overflow together.",
                "example": ".title {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}"
            }
        ],
        "quiz": [
            {
                "question": "Why should font-family end with a generic family like sans-serif?",
                "options": [
                    "It makes the text bold",
                    "It is a fallback if other fonts are not available",
                    "It is required by HTML"
                ],
                "answer": "It is a fallback if other fonts are not available"
            },
            {
                "question": "Which property removes the underline from links?",
                "options": [
                    "text-decoration: none",
                    "font-style: none",
                    "underline: false"
                ],
                "answer": "text-decoration: none"
            }
        ],
        "practice": [
            {
                "task": "Load a Google Font and use it for all headings while the body uses a system font.",
                "hint": "Add the <link> in <head> and set font-family on h1, h2, h3."
            },
            {
                "task": "Make a single-line product title that ends with ... when it is too long.",
                "hint": "Combine white-space: nowrap, overflow: hidden and text-overflow: ellipsis."
            }
        ]
    },
    {
        "id": 6,
        "title": "Backgrounds & Borders",
        "description": "Add background colors, images and gradients, and style borders and shadows.",
        "topics": [
            {
                "id": 1,
                "title": "background-color",
                "description": "Sets a solid background color for an element.",
                "example": ".alert {\n  background-color: #fff3cd;\n}"
            },
            {
                "id": 2,
                "title": "background-image",
                "description": "Adds an image behind the content. Use background-size, background-position and background-repeat to control it.",
                "example": ".hero {\n  background-image: url('hero.jpg');\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n}"
            },
            {
                "id": 3,
                "title": "Gradients",
                "description": "linear-gradient() and radial-gradient() create smooth transitions between colors without an image.",
                "example": ".banner {\n  background: linear-gradient(to right, #6a11cb, #2575fc);\n}\n\n.spot {\n  background: radial-gradient(circle, #fff, #ccc);\n}"
            },
            {
                "id": 4,
                "title": "Border Styles",
                "description": "Borders can be solid, dashed, dotted or double, and can be set per side.",
                "example": ".box {\n  border: 2px dashed gray;\n}\n\n.underline {\n  border-bottom: 3px solid orange;\n}"
            },
            {
                "id": 5,
                "title": "box-shadow",
                "description": "Adds a shadow around a box: x-offset, y-offset, blur, spread and color.",
                "example": ".card {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n}"
            },
            {
                "id": 6,
                "title": "text-shadow",
                "description": "Adds a shadow behind text: x-offset, y-offset, blur and color.",
                "example": "h1 {\n  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which value makes a background image fill the whole element?",
                "options": [
                    "background-size: cover",
                    "background-size: repeat",
                    "background-fill: full"
                ],
                "answer": "background-size: cover"
            },
            {
                "question": "Which property adds a shadow to a box?",
                "options": [
                    "text-shadow",
                    "box-shadow",
                    "shadow"
                ],
                "answer": "box-shadow"
            }
        ],
        "practice": [
            {
                "task": "Create a banner with a left-to-right gradient and white centered text.",
                "hint": "Use background: linear-gradient(to right, color1, color2)."
            },
            {
                "task": "Make a card that looks raised with a soft shadow.",
                "hint": "Try box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15)."
            }
        ]
    },
    {
        "id": 7,
        "title": "Display & Positioning",
        "description": "Control how elements flow on the page with display, position and z-index.",
        "topics": [
            {
                "id": 1,
                "title": "display: block, inline, inline-block",
                "description": "Block elements take the full width and start on a new line. Inline elements sit in the line and ignore width and height. inline-block sits in the line but accepts width and height.",
                "example": "span.tag {\n  display: inline-block;\n  padding: 4px 8px;\n}\n\na.btn {\n  display: block;\n}"
            },
            {
                "id": 2,
                "title": "display: none vs visibility: hidden",
                "description": "display: none removes the element from the layout. visibility: hidden hides it but keeps its space.",
                "example": ".hidden { display: none; }\n.invisible { visibility: hidden; }"
            },
            {
                "id": 3,
                "title": "position: relative and absolute",
                "description": "relative moves an element from its normal place and becomes the reference for absolute children. absolute places an element exactly inside its nearest positioned parent.",
                "example": ".card { position: relative; }\n\n.badge {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n}"
            },
            {
                "id": 4,
                "title": "position: fixed",
                "description": "A fixed element stays in the same place on the screen even when you scroll, like a fixed navbar.",
                "example": ".navbar {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n}"
            },
            {
                "id": 5,
                "title": "position: sticky",
                "description": "A sticky element scrolls normally until it reaches the given offset, then sticks there.",
                "example": ".sidebar {\n  position: sticky;\n  top: 72px;\n}"
            },
            {
                "id": 6,
                "title": "z-index",
                "description": "z-index controls which positioned element appears on top. Higher values sit above lower ones.",
                "example": ".modal { position: fixed; z-index: 1000; }\n.overlay { position: fixed; z-index: 999; }"
            }
        ],
        "quiz": [
            {
                "question": "Which position keeps an element in place while scrolling?",
                "options": [
                    "relative",
                    "fixed",
                    "static"
                ],
                "answer": "fixed"
            },
            {
                "question": "An absolute element is placed relative to what?",
                "options": [
                    "The browser window always",
                    "Its nearest positioned ancestor",
                    "The previous sibling"
                ],
                "answer": "Its nearest positioned ancestor"
            },
            {
                "question": "Which hides an element but keeps its space?",
                "options": [
                    "display: none",
                    "visibility: hidden",
                    "opacity: none"
                ],
                "answer": "visibility: hidden"
            }
        ],
        "practice": [
            {
                "task": "Add a 'New' badge to the top-right corner of a product card.",
                "hint": "Card gets position: relative, badge gets position: absolute with top and right."
            },
            {
                "task": "Make a navbar that stays at the top while scrolling.",
                "hint": "Use position: fixed or position: sticky with top: 0."
            }
        ]
    },
    {
        "id": 8,
        "title": "Flexbox",
        "description": "Build one-dimensional layouts in a row or a column and align items easily with Flexbox.",
        "topics": [
            {
                "id": 1,
                "title": "Flex Container",
                "description": "display: flex on a parent turns its direct children into flex items placed in a row.",
                "example": ".container {\n  display: flex;\n}"
            },
            {
                "id": 2,
                "title": "flex-direction and flex-wrap",
                "description": "flex-direction sets the main axis (row or column). flex-wrap lets items move to a new line when there is no space.",
                "example": ".container {\n  display: flex;\n  flex-direction: column;\n}\n\n.gallery {\n  display: flex;\n  flex-wrap: wrap;\n}"
            },
            {
                "id": 3,
                "title": "justify-content",
                "description": "Aligns items along the main axis: flex-start, center, flex-end, space-between, space-around, space-evenly.",
                "example": ".navbar {\n  display: flex;\n  justify-content: space-between;\n}"
            },
            {
                "id": 4,
                "title": "align-items",
                "description": "Aligns items along the cross axis: stretch, flex-start, center, flex-end, baseline.",
                "example": ".row {\n  display: flex;\n  align-items: center;\n}"
            },
            {
                "id": 5,
                "title": "Centering with Flexbox",
                "description": "justify-content and align-items together center anything horizontally and vertically.",
                "example": ".center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh;\n}"
            },
            {
                "id": 6,
                "title": "gap and flex (grow, shrink, basis)",
                "description": "gap adds space between items. flex: 1 lets an item grow to fill the remaining space.",
                "example": ".container {\n  display: flex;\n  gap: 16px;\n}\n\n.main { flex: 1; }\n.sidebar { flex: 0 0 250px; }"
            }
        ],
        "quiz": [
            {
                "question": "Which property aligns flex items along the main axis?",
                "options": [
                    "align-items",
                    "justify-content",
                    "flex-direction"
                ],
                "answer": "justify-content"
            },
            {
                "question": "What does flex: 1 do on an item?",
                "options": [
                    "Makes it 1px wide",
                    "Lets it grow to fill remaining space",
                    "Moves it to the first position"
                ],
                "answer": "Lets it grow to fill remaining space"
            },
            {
                "question": "Which property adds space between flex items?",
                "options": [
                    "gap",
                    "margin-between",
                    "spacing"
                ],
                "answer": "gap"
            }
        ],
        "practice": [
            {
                "task": "Build a navbar with the logo on the left and links on the right.",
                "hint": "display: flex with justify-content: space-between and align-items: center."
            },
            {
                "task": "Center a login box in the middle of the screen.",
                "hint": "Parent: display: flex, justify-content: center, align-items: center, height: 100vh."
            }
        ]
    },
    {
        "id": 9,
        "title": "CSS Grid",
        "description": "Build two-dimensional layouts with rows and columns using CSS Grid.",
        "topics": [
            {
                "id": 1,
                "title": "Grid Container",
                "description": "display: grid turns a parent into a grid. grid-template-columns defines the columns.",
                "example": ".grid {\n  display: grid;\n  grid-template-columns: 200px 200px 200px;\n}"
            },
            {
                "id": 2,
                "title": "The fr Unit and repeat()",
                "description": "fr is a fraction of the free space. repeat() avoids writing the same value many times.",
                "example": ".grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}"
            },
            {
                "id": 3,
                "title": "Rows and gap",
                "description": "grid-template-rows defines row sizes. gap adds space between rows and columns.",
                "example": ".layout {\n  display: grid;\n  grid-template-rows: 60px 1fr 40px;\n  gap: 10px;\n}"
            },
            {
                "id": 4,
                "title": "Spanning Columns and Rows",
                "description": "grid-column and grid-row let an item cover more than one cell.",
                "example": ".featured {\n  grid-column: span 2;\n}\n\n.tall {\n  grid-row: 1 / 3;\n}"
            },
            {
                "id": 5,
                "title": "grid-template-areas",
                "description": "Name areas of the layout and place items by name. It makes page layouts easy to read.",
                "example": ".page {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-areas:\n    \"header header\"\n    \"sidebar main\"\n    \"footer footer\";\n}\n\nheader { grid-area: header; }\naside  { grid-area: sidebar; }\nmain   { grid-area: main; }\nfooter { grid-area: footer; }"
            },
            {
                "id": 6,
                "title": "Responsive Grid with auto-fit and minmax",
                "description": "auto-fit with minmax() creates as many columns as fit, without any media queries.",
                "example": ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 16px;\n}"
            }
        ],
        "quiz": [
            {
                "question": "What does 1fr mean in Grid?",
                "options": [
                    "1 frame",
                    "One fraction of the free space",
                    "1 pixel"
                ],
                "answer": "One fraction of the free space"
            },
            {
                "question": "When should you choose Grid over Flexbox?",
                "options": [
                    "For layouts in both rows and columns",
                    "Only for text",
                    "Never, Flexbox is always better"
                ],
                "answer": "For layouts in both rows and columns"
            },
            {
                "question": "Which property makes an item cover two columns?",
                "options": [
                    "grid-column: span 2",
                    "column-count: 2",
                    "grid-width: 2"
                ],
                "answer": "grid-column: span 2"
            }
        ],
        "practice": [
            {
                "task": "Create a page layout with header, sidebar, main and footer using grid-template-areas.",
                "hint": "Give each element a grid-area name and draw the layout in grid-template-areas."
            },
            {
                "task": "Build a card gallery that shows 1 to 4 columns depending on screen width.",
                "hint": "repeat(auto-fit, minmax(250px, 1fr))."
            }
        ]
    },
    {
        "id": 10,
        "title": "Responsive Design",
        "description": "Make websites look good on phones, tablets and desktops using the viewport meta tag and media queries.",
        "topics": [
            {
                "id": 1,
                "title": "Viewport Meta Tag",
                "description": "This tag tells mobile browsers to use the device width. Without it, phones show a zoomed-out desktop page.",
                "example": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">"
            },
            {
                "id": 2,
                "title": "Media Queries",
                "description": "Media queries apply styles only when a condition is true, such as a minimum screen width.",
                "example": "@media (max-width: 768px) {\n  .sidebar {\n    display: none;\n  }\n}"
            },
            {
                "id": 3,
                "title": "Mobile-First Approach",
                "description": "Write styles for small screens first, then add min-width media queries for bigger screens.",
                "example": ".grid { display: grid; grid-template-columns: 1fr; }\n\n@media (min-width: 768px) {\n  .grid { grid-template-columns: repeat(2, 1fr); }\n}\n\n@media (min-width: 1200px) {\n  .grid { grid-template-columns: repeat(4, 1fr); }\n}"
            },
            {
                "id": 4,
                "title": "Common Breakpoints",
                "description": "Typical breakpoints are around 576px (phones), 768px (tablets), 992px (laptops) and 1200px (desktops). Pick them based on your content.",
                "example": "@media (min-width: 576px) { }\n@media (min-width: 768px) { }\n@media (min-width: 992px) { }\n@media (min-width: 1200px) { }"
            },
            {
                "id": 5,
                "title": "Responsive Images",
                "description": "max-width: 100% stops images from overflowing their container. object-fit controls how they fill a fixed box.",
                "example": "img {\n  max-width: 100%;\n  height: auto;\n}\n\n.thumb {\n  width: 200px;\n  height: 200px;\n  object-fit: cover;\n}"
            },
            {
                "id": 6,
                "title": "Fluid Sizes with clamp()",
                "description": "clamp(min, preferred, max) lets a value grow with the screen but stay within limits.",
                "example": "h1 {\n  font-size: clamp(1.5rem, 4vw, 3rem);\n}"
            }
        ],
        "quiz": [
            {
                "question": "What is mobile-first design?",
                "options": [
                    "Designing only for mobile",
                    "Writing small-screen styles first and adding styles for larger screens",
                    "Using only px units"
                ],
                "answer": "Writing small-screen styles first and adding styles for larger screens"
            },
            {
                "question": "Which CSS keeps images inside their container?",
                "options": [
                    "max-width: 100%",
                    "width: 100vw",
                    "overflow: images"
                ],
                "answer": "max-width: 100%"
            },
            {
                "question": "What does @media (min-width: 768px) mean?",
                "options": [
                    "Apply styles when the screen is 768px or wider",
                    "Apply styles when the screen is smaller than 768px",
                    "Set the page width to 768px"
                ],
                "answer": "Apply styles when the screen is 768px or wider"
            }
        ],
        "practice": [
            {
                "task": "Make a 3-column layout that becomes 1 column on phones.",
                "hint": "Start with 1 column and add a min-width media query for 3 columns."
            },
            {
                "task": "Make the main heading grow with the screen but never be smaller than 24px or larger than 48px.",
                "hint": "font-size: clamp(24px, 5vw, 48px)."
            }
        ]
    },
    {
        "id": 11,
        "title": "Pseudo-classes & Pseudo-elements",
        "description": "Style elements based on their state or position, and style parts of elements without extra HTML.",
        "topics": [
            {
                "id": 1,
                "title": ":hover, :focus and :active",
                "description": "These pseudo-classes style an element when the mouse is over it, when it has keyboard focus, or while it is being clicked.",
                "example": ".btn:hover { background: #0b5ed7; }\n.btn:active { transform: scale(0.97); }\ninput:focus { outline: 2px solid #0d6efd; }"
            },
            {
                "id": 2,
                "title": ":first-child, :last-child, :nth-child()",
                "description": "Select elements based on their position among siblings.",
                "example": "li:first-child { font-weight: bold; }\nli:last-child { border-bottom: none; }\ntr:nth-child(even) { background: #f2f2f2; }"
            },
            {
                "id": 3,
                "title": ":not() and :checked",
                "description": ":not() excludes elements. :checked selects checked checkboxes and radio buttons.",
                "example": "p:not(.intro) { color: gray; }\n\ninput:checked + label {\n  color: green;\n}"
            },
            {
                "id": 4,
                "title": "::before and ::after",
                "description": "These pseudo-elements insert content before or after an element's content. They need the content property.",
                "example": ".required::after {\n  content: ' *';\n  color: red;\n}\n\n.quote::before {\n  content: '\\201C';\n}"
            },
            {
                "id": 5,
                "title": "::placeholder and ::selection",
                "description": "Style the placeholder text of inputs and the text the user selects.",
                "example": "input::placeholder {\n  color: #999;\n}\n\n::selection {\n  background: gold;\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which selector styles every even table row?",
                "options": [
                    "tr:even",
                    "tr:nth-child(even)",
                    "tr::even"
                ],
                "answer": "tr:nth-child(even)"
            },
            {
                "question": "Which property is required for ::before and ::after to show?",
                "options": [
                    "display",
                    "content",
                    "position"
                ],
                "answer": "content"
            }
        ],
        "practice": [
            {
                "task": "Make a striped table where every other row has a light gray background.",
                "hint": "Use tr:nth-child(even)."
            },
            {
                "task": "Add a red * after every label with the class required.",
                "hint": ".required::after { content: ' *'; }"
            }
        ]
    },
    {
        "id": 12,
        "title": "Transitions & Animations",
        "description": "Add smooth changes and motion with transitions, transforms and keyframe animations.",
        "topics": [
            {
                "id": 1,
                "title": "transition",
                "description": "A transition animates a property change smoothly over time, for example on hover.",
                "example": ".btn {\n  background: #0d6efd;\n  transition: background 0.3s ease;\n}\n\n.btn:hover {\n  background: #084298;\n}"
            },
            {
                "id": 2,
                "title": "transform",
                "description": "transform moves, rotates, scales or skews an element without changing the layout around it.",
                "example": ".card:hover {\n  transform: translateY(-5px) scale(1.02);\n}\n\n.icon {\n  transform: rotate(45deg);\n}"
            },
            {
                "id": 3,
                "title": "Timing Functions",
                "description": "Timing functions control the speed curve: linear, ease, ease-in, ease-out, ease-in-out or a custom cubic-bezier().",
                "example": ".box {\n  transition: transform 0.5s ease-in-out;\n}"
            },
            {
                "id": 4,
                "title": "@keyframes",
                "description": "@keyframes defines the steps of an animation from start (0% / from) to end (100% / to).",
                "example": "@keyframes fadeIn {\n  from { opacity: 0; }\n  to   { opacity: 1; }\n}"
            },
            {
                "id": 5,
                "title": "animation Property",
                "description": "Apply keyframes with animation: name, duration, timing, delay, iteration count and direction.",
                "example": ".loader {\n  animation: spin 1s linear infinite;\n}\n\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}"
            },
            {
                "id": 6,
                "title": "Respecting Reduced Motion",
                "description": "Some users get sick from motion. The prefers-reduced-motion media query lets you turn animations off for them.",
                "example": "@media (prefers-reduced-motion: reduce) {\n  * {\n    animation: none !important;\n    transition: none !important;\n  }\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which is used to define the steps of an animation?",
                "options": [
                    "@media",
                    "@keyframes",
                    "@animate"
                ],
                "answer": "@keyframes"
            },
            {
                "question": "Which value makes an animation repeat forever?",
                "options": [
                    "infinite",
                    "forever",
                    "loop"
                ],
                "answer": "infinite"
            },
            {
                "question": "Does transform change the layout of surrounding elements?",
                "options": [
                    "Yes",
                    "No"
                ],
                "answer": "No"
            }
        ],
        "practice": [
            {
                "task": "Make a card lift up slightly with a bigger shadow when hovered.",
                "hint": "Use transition, transform: translateY(-5px) and a stronger box-shadow on :hover."
            },
            {
                "task": "Build a spinning loading circle.",
                "hint": "A circle with one colored border side and animation: spin 1s linear infinite."
            }
        ]
    },
    {
        "id": 13,
        "title": "CSS Variables",
        "description": "Store reusable values in custom properties to keep your styles consistent and build themes.",
        "topics": [
            {
                "id": 1,
                "title": "Declaring Variables",
                "description": "Custom properties start with two dashes. Declaring them on :root makes them available everywhere.",
                "example": ":root {\n  --primary: #0d6efd;\n  --radius: 8px;\n  --spacing: 16px;\n}"
            },
            {
                "id": 2,
                "title": "Using var()",
                "description": "Read a variable with var(). You can give a fallback value as the second argument.",
                "example": ".btn {\n  background: var(--primary);\n  border-radius: var(--radius);\n  padding: var(--spacing, 12px);\n}"
            },
            {
                "id": 3,
                "title": "Scope and Overriding",
                "description": "Variables follow the cascade. A variable set on an element overrides the global one for that element and its children.",
                "example": ".danger-zone {\n  --primary: #dc3545;\n}\n/* buttons inside .danger-zone become red */"
            },
            {
                "id": 4,
                "title": "Dark Mode with Variables",
                "description": "Change a few variables to switch the whole site between light and dark themes.",
                "example": ":root {\n  --bg: #ffffff;\n  --text: #212529;\n}\n\n[data-theme=\"dark\"] {\n  --bg: #121212;\n  --text: #f1f1f1;\n}\n\nbody {\n  background: var(--bg);\n  color: var(--text);\n}"
            },
            {
                "id": 5,
                "title": "calc() with Variables",
                "description": "calc() does math with mixed units and works well with variables.",
                "example": ".sidebar {\n  width: calc(100% - var(--spacing) * 2);\n}"
            }
        ],
        "quiz": [
            {
                "question": "How does a CSS variable name start?",
                "options": [
                    "$",
                    "--",
                    "@"
                ],
                "answer": "--"
            },
            {
                "question": "Which function reads a CSS variable?",
                "options": [
                    "get()",
                    "var()",
                    "use()"
                ],
                "answer": "var()"
            }
        ],
        "practice": [
            {
                "task": "Define a color palette with variables on :root and use it for buttons, links and headings.",
                "hint": "--primary, --secondary, --text and var(--primary)."
            },
            {
                "task": "Build a light/dark theme switch by changing variables on a data-theme attribute.",
                "hint": "Toggle document.documentElement.dataset.theme with JavaScript."
            }
        ]
    },
    {
        "id": 14,
        "title": "Specificity & Cascade",
        "description": "Understand how the browser decides which rule wins when several rules target the same element.",
        "topics": [
            {
                "id": 1,
                "title": "The Cascade",
                "description": "When two rules have the same importance and specificity, the one written later wins.",
                "example": "p { color: blue; }\np { color: green; } /* green wins */"
            },
            {
                "id": 2,
                "title": "Specificity",
                "description": "More specific selectors win. Order from weakest to strongest: element, class / attribute / pseudo-class, ID, inline style.",
                "example": "p { color: black; }          /* 0-0-1 */\n.text { color: blue; }      /* 0-1-0 */\n#intro { color: red; }      /* 1-0-0  wins */"
            },
            {
                "id": 3,
                "title": "Inheritance",
                "description": "Some properties like color and font are inherited by children. Others like margin and border are not. Use inherit to force it.",
                "example": "body { color: #333; } /* children inherit this */\n\nbutton {\n  font: inherit;\n}"
            },
            {
                "id": 4,
                "title": "!important",
                "description": "!important overrides normal rules. Avoid it, because it makes styles hard to change later.",
                "example": ".hidden {\n  display: none !important;\n}"
            },
            {
                "id": 5,
                "title": "CSS Reset",
                "description": "Browsers add default margins and styles. A small reset makes pages look the same in every browser.",
                "example": "*, *::before, *::after {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nimg {\n  display: block;\n  max-width: 100%;\n}"
            },
            {
                "id": 6,
                "title": "Naming Classes (BEM)",
                "description": "BEM (Block__Element--Modifier) is a naming style that keeps selectors simple and avoids specificity fights.",
                "example": ".card { }\n.card__title { }\n.card__button { }\n.card__button--primary { }"
            }
        ],
        "quiz": [
            {
                "question": "Which selector has the highest specificity?",
                "options": [
                    "p",
                    ".text",
                    "#intro"
                ],
                "answer": "#intro"
            },
            {
                "question": "Two rules have the same specificity. Which one wins?",
                "options": [
                    "The first one",
                    "The last one",
                    "Neither"
                ],
                "answer": "The last one"
            },
            {
                "question": "Which property is inherited by default?",
                "options": [
                    "margin",
                    "color",
                    "border"
                ],
                "answer": "color"
            }
        ],
        "practice": [
            {
                "task": "Write three rules for the same paragraph with an element, a class and an ID selector and predict the final color.",
                "hint": "ID beats class, class beats element."
            },
            {
                "task": "Rename the classes of a small component using BEM.",
                "hint": "block, block__element, block__element--modifier."
            }
        ]
    }
]
