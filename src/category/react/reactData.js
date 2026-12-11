/* eslint-disable no-template-curly-in-string -- examples show ${...} template literals as text */
export let reactCourse = [
    {
        "id": 1,
        "title": "Introduction",
        "description": "Learn what React is, why it is popular, and create your first React app.",
        "topics": [
            {
                "id": 1,
                "title": "What is React?",
                "description": "React is a JavaScript library for building user interfaces from small, reusable pieces called components. It was created by Meta and is the most used frontend library.",
                "example": "function Welcome() {\n  return <h1>Hello, React!</h1>;\n}"
            },
            {
                "id": 2,
                "title": "Single Page Applications (SPA)",
                "description": "A React app loads one HTML page and then updates parts of it with JavaScript, instead of loading a new page from the server for every click. This makes it feel fast, like a desktop app.",
                "example": "Traditional site: click -> server sends a new HTML page\nReact SPA:       click -> React updates only what changed"
            },
            {
                "id": 3,
                "title": "Virtual DOM",
                "description": "React keeps a lightweight copy of the page in memory (the virtual DOM). When data changes, it compares the new copy with the old one and updates only the real DOM elements that changed.",
                "example": "state changes -> new virtual DOM -> diff with old -> update only changed nodes"
            },
            {
                "id": 4,
                "title": "Declarative UI",
                "description": "You describe what the UI should look like for the current data, and React works out how to update the page. You don't change the DOM by hand.",
                "example": "// Imperative (plain JS)\ndocument.getElementById(\"count\").textContent = count;\n\n// Declarative (React)\n<p>{count}</p>"
            },
            {
                "id": 5,
                "title": "Creating a Project with Vite",
                "description": "Vite is the recommended tool to start a new React project. It sets up a fast dev server and a build step.",
                "example": "npm create vite@latest my-app -- --template react\ncd my-app\nnpm install\nnpm run dev"
            },
            {
                "id": 6,
                "title": "Project Structure",
                "description": "index.html has a root div. main.jsx renders the App component into it. You write your components in the src folder.",
                "example": "// main.jsx\nimport { createRoot } from \"react-dom/client\";\nimport App from \"./App\";\n\ncreateRoot(document.getElementById(\"root\")).render(<App />);"
            }
        ],
        "quiz": [
            {
                "question": "What is React?",
                "options": [
                    "A database",
                    "A JavaScript library for building user interfaces",
                    "A CSS framework"
                ],
                "answer": "A JavaScript library for building user interfaces"
            },
            {
                "question": "What does the virtual DOM help React do?",
                "options": [
                    "Update only the parts of the page that changed",
                    "Store data on the server",
                    "Write CSS automatically"
                ],
                "answer": "Update only the parts of the page that changed"
            },
            {
                "question": "Which command starts a new React project with Vite?",
                "options": [
                    "npm create vite@latest",
                    "npm install react-new",
                    "react init"
                ],
                "answer": "npm create vite@latest"
            }
        ],
        "practice": [
            {
                "task": "Create a new React app with Vite and change the App component to show your name.",
                "hint": "Edit src/App.jsx and save; the browser updates automatically."
            },
            {
                "task": "Open React DevTools in the browser and inspect the component tree.",
                "hint": "Install the React Developer Tools browser extension."
            }
        ]
    },
    {
        "id": 2,
        "title": "JSX",
        "description": "Write HTML-like markup inside JavaScript with JSX and learn its rules.",
        "topics": [
            {
                "id": 1,
                "title": "What is JSX?",
                "description": "JSX is a syntax that looks like HTML but lives in JavaScript. Build tools turn it into regular JavaScript function calls.",
                "example": "const element = <h1 className=\"title\">Hello</h1>;"
            },
            {
                "id": 2,
                "title": "Embedding Expressions",
                "description": "Use curly braces { } to put any JavaScript expression into JSX: variables, calculations or function calls.",
                "example": "const name = \"Asha\";\nconst marks = 88;\n\nreturn <p>{name} scored {marks}% ({marks >= 35 ? \"Pass\" : \"Fail\"})</p>;"
            },
            {
                "id": 3,
                "title": "One Parent Element",
                "description": "A component must return one root element. Use a Fragment (<>...</>) to group elements without adding an extra div.",
                "example": "return (\n  <>\n    <h1>Title</h1>\n    <p>Paragraph</p>\n  </>\n);"
            },
            {
                "id": 4,
                "title": "JSX Attribute Rules",
                "description": "Use className instead of class and htmlFor instead of for. Attributes are camelCase, and every tag must be closed.",
                "example": "<label htmlFor=\"email\" className=\"form-label\">Email</label>\n<input id=\"email\" type=\"email\" />\n<img src={logo} alt=\"Logo\" />"
            },
            {
                "id": 5,
                "title": "Inline Styles",
                "description": "The style attribute takes a JavaScript object with camelCase property names.",
                "example": "<div style={{ backgroundColor: \"lightblue\", padding: \"10px\", fontSize: 18 }}>\n  Styled box\n</div>"
            },
            {
                "id": 6,
                "title": "Comments in JSX",
                "description": "Inside JSX, comments go in curly braces.",
                "example": "return (\n  <div>\n    {/* This is a JSX comment */}\n    <p>Hello</p>\n  </div>\n);"
            }
        ],
        "quiz": [
            {
                "question": "Which attribute is used for CSS classes in JSX?",
                "options": [
                    "class",
                    "className",
                    "cssClass"
                ],
                "answer": "className"
            },
            {
                "question": "How do you put a JavaScript expression in JSX?",
                "options": [
                    "With curly braces { }",
                    "With $( )",
                    "With double quotes"
                ],
                "answer": "With curly braces { }"
            },
            {
                "question": "What does <>...</> create?",
                "options": [
                    "An empty div",
                    "A Fragment that groups elements without extra DOM",
                    "A comment"
                ],
                "answer": "A Fragment that groups elements without extra DOM"
            }
        ],
        "practice": [
            {
                "task": "Build a profile card in JSX showing a name, photo, and age taken from variables.",
                "hint": "Use { } to insert the variables."
            },
            {
                "task": "Convert a small HTML snippet with class and for attributes into valid JSX.",
                "hint": "class -> className, for -> htmlFor, close every tag."
            }
        ]
    },
    {
        "id": 3,
        "title": "Components & Props",
        "description": "Split the UI into reusable components and pass data into them with props.",
        "topics": [
            {
                "id": 1,
                "title": "Function Components",
                "description": "A component is a JavaScript function that returns JSX. Its name must start with a capital letter.",
                "example": "function Header() {\n  return <h1>CodeSaarthi</h1>;\n}\n\nexport default Header;"
            },
            {
                "id": 2,
                "title": "Using Components",
                "description": "Import a component and use it like an HTML tag. Components can be reused many times.",
                "example": "import Header from \"./Header\";\n\nfunction App() {\n  return (\n    <div>\n      <Header />\n      <Header />\n    </div>\n  );\n}"
            },
            {
                "id": 3,
                "title": "Props",
                "description": "Props pass data from a parent to a child component, like function arguments. They are read-only inside the child.",
                "example": "function Greeting(props) {\n  return <p>Hello, {props.name}!</p>;\n}\n\n<Greeting name=\"Asha\" />"
            },
            {
                "id": 4,
                "title": "Destructuring Props and Defaults",
                "description": "Destructure props in the parameter list for cleaner code, and give default values.",
                "example": "function Button({ label, color = \"primary\" }) {\n  return <button className={`btn btn-${color}`}>{label}</button>;\n}\n\n<Button label=\"Save\" />\n<Button label=\"Delete\" color=\"danger\" />"
            },
            {
                "id": 5,
                "title": "The children Prop",
                "description": "Whatever you put between a component's opening and closing tags arrives as props.children. Useful for wrapper components like cards and layouts.",
                "example": "function Card({ children }) {\n  return <div className=\"card p-3\">{children}</div>;\n}\n\n<Card>\n  <h5>Title</h5>\n  <p>Any content</p>\n</Card>"
            },
            {
                "id": 6,
                "title": "Passing Functions as Props",
                "description": "A parent can pass a function to a child so the child can tell the parent something happened.",
                "example": "function Child({ onSelect }) {\n  return <button onClick={() => onSelect(\"React\")}>Pick React</button>;\n}\n\nfunction Parent() {\n  return <Child onSelect={(topic) => console.log(topic)} />;\n}"
            }
        ],
        "quiz": [
            {
                "question": "Why must component names start with a capital letter?",
                "options": [
                    "So React can tell them apart from HTML tags",
                    "It is only a style preference",
                    "To make them load faster"
                ],
                "answer": "So React can tell them apart from HTML tags"
            },
            {
                "question": "Can a child component change its props?",
                "options": [
                    "Yes, freely",
                    "No, props are read-only"
                ],
                "answer": "No, props are read-only"
            },
            {
                "question": "What is props.children?",
                "options": [
                    "The child components' state",
                    "The content placed between a component's opening and closing tags",
                    "A list of all components"
                ],
                "answer": "The content placed between a component's opening and closing tags"
            }
        ],
        "practice": [
            {
                "task": "Create a ProductCard component and render three products with different props.",
                "hint": "Pass name, price and image as props."
            },
            {
                "task": "Create a reusable Alert component that shows any children inside a colored box.",
                "hint": "Use props.children and a type prop for the color."
            }
        ]
    },
    {
        "id": 4,
        "title": "State with useState",
        "description": "Make components interactive by storing changing data in state.",
        "topics": [
            {
                "id": 1,
                "title": "What is State?",
                "description": "State is data that belongs to a component and can change over time. When state changes, React re-renders the component.",
                "example": "Props: data passed in from the parent (read-only)\nState: data the component owns and can update"
            },
            {
                "id": 2,
                "title": "useState Hook",
                "description": "useState returns the current value and a function to update it. Always update through the setter, never by assigning directly.",
                "example": "import { useState } from \"react\";\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Clicked {count} times\n    </button>\n  );\n}"
            },
            {
                "id": 3,
                "title": "Functional Updates",
                "description": "When the new value depends on the old one, pass a function to the setter. It always receives the latest value.",
                "example": "setCount(prev => prev + 1);\nsetCount(prev => prev + 1); // adds 2 in total"
            },
            {
                "id": 4,
                "title": "State with Objects",
                "description": "Never change a state object directly. Create a new object with the spread operator and change only the fields you need.",
                "example": "const [user, setUser] = useState({ name: \"Asha\", age: 20 });\n\nsetUser({ ...user, age: 21 });"
            },
            {
                "id": 5,
                "title": "State with Arrays",
                "description": "Use methods that return a new array: spread to add, filter to remove, map to update.",
                "example": "const [todos, setTodos] = useState([]);\n\nsetTodos([...todos, newTodo]);                       // add\nsetTodos(todos.filter(t => t.id !== id));            // remove\nsetTodos(todos.map(t => t.id === id ? { ...t, done: true } : t)); // update"
            },
            {
                "id": 6,
                "title": "Lifting State Up",
                "description": "When two components need the same data, move the state to their closest common parent and pass it down as props.",
                "example": "function Parent() {\n  const [city, setCity] = useState(\"Pune\");\n  return (\n    <>\n      <CityPicker city={city} onChange={setCity} />\n      <Weather city={city} />\n    </>\n  );\n}"
            }
        ],
        "quiz": [
            {
                "question": "What does useState return?",
                "options": [
                    "Only the value",
                    "The current value and a function to update it",
                    "A promise"
                ],
                "answer": "The current value and a function to update it"
            },
            {
                "question": "What happens when state changes?",
                "options": [
                    "Nothing until the page is refreshed",
                    "React re-renders the component",
                    "The app restarts"
                ],
                "answer": "React re-renders the component"
            },
            {
                "question": "How should you add an item to an array in state?",
                "options": [
                    "todos.push(item)",
                    "setTodos([...todos, item])",
                    "todos[todos.length] = item"
                ],
                "answer": "setTodos([...todos, item])"
            }
        ],
        "practice": [
            {
                "task": "Build a counter with increment, decrement and reset buttons that never goes below 0.",
                "hint": "Use Math.max(0, prev - 1) in the setter."
            },
            {
                "task": "Build a to-do list where you can add and delete tasks.",
                "hint": "Store an array of { id, text } objects in state."
            }
        ]
    },
    {
        "id": 5,
        "title": "Handling Events",
        "description": "Respond to clicks, typing and other user actions with event handlers.",
        "topics": [
            {
                "id": 1,
                "title": "onClick",
                "description": "Pass a function to onClick. Pass the function itself, don't call it, or it will run during render.",
                "example": "function handleClick() {\n  alert(\"Clicked!\");\n}\n\n<button onClick={handleClick}>Click me</button>   // correct\n<button onClick={handleClick()}>Click me</button> // wrong: runs immediately"
            },
            {
                "id": 2,
                "title": "Passing Arguments",
                "description": "Wrap the call in an arrow function to pass arguments to a handler.",
                "example": "<button onClick={() => deleteItem(item.id)}>Delete</button>"
            },
            {
                "id": 3,
                "title": "The Event Object",
                "description": "Handlers receive an event object with details like the target element and its value.",
                "example": "function handleChange(e) {\n  console.log(e.target.value);\n}\n\n<input onChange={handleChange} />"
            },
            {
                "id": 4,
                "title": "preventDefault",
                "description": "Stop the browser's default action, such as reloading the page when a form is submitted.",
                "example": "function handleSubmit(e) {\n  e.preventDefault();\n  console.log(\"Form submitted without reload\");\n}\n\n<form onSubmit={handleSubmit}>...</form>"
            },
            {
                "id": 5,
                "title": "Common Events",
                "description": "React supports all DOM events in camelCase: onClick, onChange, onSubmit, onKeyDown, onMouseEnter, onFocus, onBlur and more.",
                "example": "<input\n  onKeyDown={(e) => e.key === \"Enter\" && search()}\n  onFocus={() => setActive(true)}\n  onBlur={() => setActive(false)}\n/>"
            }
        ],
        "quiz": [
            {
                "question": "Which is the correct way to attach a click handler?",
                "options": [
                    "onClick={handleClick}",
                    "onclick=\"handleClick()\"",
                    "onClick={handleClick()}"
                ],
                "answer": "onClick={handleClick}"
            },
            {
                "question": "What does e.preventDefault() do in a form submit handler?",
                "options": [
                    "Clears the form",
                    "Stops the page from reloading",
                    "Validates the form"
                ],
                "answer": "Stops the page from reloading"
            }
        ],
        "practice": [
            {
                "task": "Build a 'like' button that toggles between Like and Liked when clicked.",
                "hint": "Store a boolean in state and flip it with !prev."
            },
            {
                "task": "Show a live character count under a textarea as the user types.",
                "hint": "Use onChange and e.target.value.length."
            }
        ]
    },
    {
        "id": 6,
        "title": "Conditional Rendering & Lists",
        "description": "Show different UI based on conditions and render lists of data with keys.",
        "topics": [
            {
                "id": 1,
                "title": "if/else in Components",
                "description": "Use a normal if statement to return different JSX early.",
                "example": "function Dashboard({ user }) {\n  if (!user) {\n    return <p>Please log in</p>;\n  }\n  return <h1>Welcome, {user.name}</h1>;\n}"
            },
            {
                "id": 2,
                "title": "Ternary Operator",
                "description": "Use condition ? a : b inside JSX to choose between two pieces of UI.",
                "example": "<span className={isActive ? \"text-success\" : \"text-danger\"}>\n  {isActive ? \"Active\" : \"Beta\"}\n</span>"
            },
            {
                "id": 3,
                "title": "Logical && Operator",
                "description": "Use condition && element to show something only when the condition is true. Be careful with 0, which renders as 0.",
                "example": "{cart.length > 0 && <p>{cart.length} items in cart</p>}\n\n// Avoid: {cart.length && <p>...</p>} shows 0 when empty"
            },
            {
                "id": 4,
                "title": "Rendering Lists with map()",
                "description": "Use map() to turn an array of data into an array of elements.",
                "example": "const fruits = [\"Apple\", \"Mango\", \"Banana\"];\n\n<ul>\n  {fruits.map(fruit => <li key={fruit}>{fruit}</li>)}\n</ul>"
            },
            {
                "id": 5,
                "title": "Keys",
                "description": "Each list item needs a unique, stable key so React can track it between renders. Use an id from your data; avoid the array index when items can be added, removed or reordered.",
                "example": "{students.map(s => (\n  <StudentCard key={s.id} student={s} />\n))}"
            },
            {
                "id": 6,
                "title": "Filtering Before Rendering",
                "description": "Combine filter() and map() to show only matching items, such as search results.",
                "example": "const visible = products.filter(p =>\n  p.name.toLowerCase().includes(search.toLowerCase())\n);\n\n{visible.map(p => <ProductCard key={p.id} product={p} />)}"
            }
        ],
        "quiz": [
            {
                "question": "Why does React need a key on list items?",
                "options": [
                    "For styling",
                    "To track which items changed, were added or removed",
                    "To sort the list"
                ],
                "answer": "To track which items changed, were added or removed"
            },
            {
                "question": "What is the best value for a key?",
                "options": [
                    "A unique id from the data",
                    "Math.random()",
                    "The array index, always"
                ],
                "answer": "A unique id from the data"
            },
            {
                "question": "What does {count && <p>Items</p>} render when count is 0?",
                "options": [
                    "Nothing",
                    "0",
                    "Items"
                ],
                "answer": "0"
            }
        ],
        "practice": [
            {
                "task": "Render a list of students as cards and show 'No students found' when the list is empty.",
                "hint": "Check students.length === 0 before mapping."
            },
            {
                "task": "Add a search box that filters a product list as the user types.",
                "hint": "Keep the search text in state and filter before map."
            }
        ]
    },
    {
        "id": 7,
        "title": "Forms",
        "description": "Build forms with controlled inputs, handle submission and validate input.",
        "topics": [
            {
                "id": 1,
                "title": "Controlled Inputs",
                "description": "In a controlled input, React state holds the value and onChange updates it. The state is the single source of truth.",
                "example": "const [email, setEmail] = useState(\"\");\n\n<input\n  type=\"email\"\n  value={email}\n  onChange={(e) => setEmail(e.target.value)}\n/>"
            },
            {
                "id": 2,
                "title": "One State Object for Many Fields",
                "description": "Use the input's name attribute to update the matching field of one state object.",
                "example": "const [form, setForm] = useState({ name: \"\", email: \"\" });\n\nfunction handleChange(e) {\n  setForm({ ...form, [e.target.name]: e.target.value });\n}\n\n<input name=\"name\" value={form.name} onChange={handleChange} />\n<input name=\"email\" value={form.email} onChange={handleChange} />"
            },
            {
                "id": 3,
                "title": "Checkboxes, Radios and Selects",
                "description": "Checkboxes use checked instead of value. Radios compare their value with state. Selects work like text inputs.",
                "example": "<input type=\"checkbox\" checked={agree} onChange={(e) => setAgree(e.target.checked)} />\n\n<select value={course} onChange={(e) => setCourse(e.target.value)}>\n  <option value=\"react\">React</option>\n  <option value=\"java\">Java</option>\n</select>"
            },
            {
                "id": 4,
                "title": "Submitting a Form",
                "description": "Handle onSubmit on the form, prevent the page reload, then use the state values.",
                "example": "function handleSubmit(e) {\n  e.preventDefault();\n  if (!form.email.includes(\"@\")) {\n    setError(\"Enter a valid email\");\n    return;\n  }\n  saveStudent(form);\n}"
            },
            {
                "id": 5,
                "title": "React Hook Form",
                "description": "react-hook-form is a popular library that handles form state and validation with less code and fewer re-renders.",
                "example": "import { useForm } from \"react-hook-form\";\n\nconst { register, handleSubmit, formState: { errors } } = useForm();\n\n<form onSubmit={handleSubmit(data => console.log(data))}>\n  <input {...register(\"email\", { required: \"Email is required\" })} />\n  {errors.email && <p>{errors.email.message}</p>}\n</form>"
            }
        ],
        "quiz": [
            {
                "question": "In a controlled input, where does the value live?",
                "options": [
                    "In the DOM only",
                    "In React state",
                    "In localStorage"
                ],
                "answer": "In React state"
            },
            {
                "question": "Which property holds a checkbox's on/off value?",
                "options": [
                    "value",
                    "checked",
                    "selected"
                ],
                "answer": "checked"
            }
        ],
        "practice": [
            {
                "task": "Build a registration form with name, email, password and a terms checkbox, and show errors under invalid fields.",
                "hint": "Keep errors in a state object keyed by field name."
            },
            {
                "task": "Rebuild the same form with react-hook-form.",
                "hint": "Use register with required and minLength rules."
            }
        ]
    },
    {
        "id": 8,
        "title": "useEffect & Data Fetching",
        "description": "Run side effects such as fetching data, timers and subscriptions with useEffect.",
        "topics": [
            {
                "id": 1,
                "title": "What is a Side Effect?",
                "description": "A side effect is work that reaches outside the component's render: fetching data, setting timers, changing the document title, or subscribing to events.",
                "example": "useEffect(() => {\n  document.title = `You clicked ${count} times`;\n}, [count]);"
            },
            {
                "id": 2,
                "title": "The Dependency Array",
                "description": "The second argument decides when the effect runs: no array runs after every render, [] runs once after the first render, [a, b] runs when a or b changes.",
                "example": "useEffect(() => { /* every render */ });\nuseEffect(() => { /* once on mount */ }, []);\nuseEffect(() => { /* when userId changes */ }, [userId]);"
            },
            {
                "id": 3,
                "title": "Cleanup Functions",
                "description": "Return a function from the effect to clean up timers, listeners or subscriptions when the component unmounts or before the effect runs again.",
                "example": "useEffect(() => {\n  const id = setInterval(() => setSeconds(s => s + 1), 1000);\n  return () => clearInterval(id);\n}, []);"
            },
            {
                "id": 4,
                "title": "Fetching Data",
                "description": "Fetch inside useEffect and store loading, data and error in state so the UI can show each case.",
                "example": "const [users, setUsers] = useState([]);\nconst [loading, setLoading] = useState(true);\nconst [error, setError] = useState(null);\n\nuseEffect(() => {\n  fetch(\"https://jsonplaceholder.typicode.com/users\")\n    .then(res => {\n      if (!res.ok) throw new Error(\"Request failed\");\n      return res.json();\n    })\n    .then(setUsers)\n    .catch(setError)\n    .finally(() => setLoading(false));\n}, []);"
            },
            {
                "id": 5,
                "title": "Avoiding Race Conditions",
                "description": "If the input changes quickly, an old request can finish after a new one. Abort the old request in the cleanup.",
                "example": "useEffect(() => {\n  const controller = new AbortController();\n  fetch(`/api/search?q=${query}`, { signal: controller.signal })\n    .then(res => res.json())\n    .then(setResults)\n    .catch(err => { if (err.name !== \"AbortError\") setError(err); });\n  return () => controller.abort();\n}, [query]);"
            },
            {
                "id": 6,
                "title": "When You Don't Need an Effect",
                "description": "Don't use an effect to calculate values from props or state. Compute them during render instead.",
                "example": "// Unnecessary\nuseEffect(() => setFullName(first + \" \" + last), [first, last]);\n\n// Better\nconst fullName = first + \" \" + last;"
            }
        ],
        "quiz": [
            {
                "question": "When does useEffect(fn, []) run?",
                "options": [
                    "After every render",
                    "Once, after the first render",
                    "Never"
                ],
                "answer": "Once, after the first render"
            },
            {
                "question": "What is the cleanup function used for?",
                "options": [
                    "Clearing state",
                    "Stopping timers, listeners or requests started by the effect",
                    "Deleting the component"
                ],
                "answer": "Stopping timers, listeners or requests started by the effect"
            }
        ],
        "practice": [
            {
                "task": "Fetch users from jsonplaceholder.typicode.com and show loading and error states.",
                "hint": "Keep loading, data and error in three state variables."
            },
            {
                "task": "Build a stopwatch with start, stop and reset that cleans up its interval.",
                "hint": "Return () => clearInterval(id) from the effect."
            }
        ]
    },
    {
        "id": 9,
        "title": "More Hooks",
        "description": "Use useRef, useReducer, useMemo and useCallback for DOM access, complex state and performance.",
        "topics": [
            {
                "id": 1,
                "title": "Rules of Hooks",
                "description": "Call hooks only at the top level of a component or custom hook. Never call them inside loops, conditions or normal functions.",
                "example": "// Wrong\nif (loggedIn) {\n  const [name, setName] = useState(\"\");\n}\n\n// Right\nconst [name, setName] = useState(\"\");"
            },
            {
                "id": 2,
                "title": "useRef for DOM Elements",
                "description": "useRef gives direct access to a DOM element, for example to focus an input.",
                "example": "const inputRef = useRef(null);\n\n<input ref={inputRef} />\n<button onClick={() => inputRef.current.focus()}>Focus</button>"
            },
            {
                "id": 3,
                "title": "useRef for Values",
                "description": "A ref can also store a value that survives re-renders but does not cause a re-render when it changes, like a timer id.",
                "example": "const timerRef = useRef(null);\n\nfunction start() {\n  timerRef.current = setInterval(tick, 1000);\n}\nfunction stop() {\n  clearInterval(timerRef.current);\n}"
            },
            {
                "id": 4,
                "title": "useReducer",
                "description": "useReducer manages state with a reducer function and actions. It suits complex state with many related updates.",
                "example": "function reducer(state, action) {\n  switch (action.type) {\n    case \"add\": return { count: state.count + 1 };\n    case \"reset\": return { count: 0 };\n    default: return state;\n  }\n}\n\nconst [state, dispatch] = useReducer(reducer, { count: 0 });\n<button onClick={() => dispatch({ type: \"add\" })}>{state.count}</button>"
            },
            {
                "id": 5,
                "title": "useMemo",
                "description": "useMemo remembers the result of an expensive calculation and recalculates only when its dependencies change.",
                "example": "const sorted = useMemo(\n  () => [...products].sort((a, b) => a.price - b.price),\n  [products]\n);"
            },
            {
                "id": 6,
                "title": "useCallback",
                "description": "useCallback remembers a function between renders. It helps when passing callbacks to memoized child components.",
                "example": "const handleDelete = useCallback((id) => {\n  setItems(items => items.filter(i => i.id !== id));\n}, []);\n\n<ItemList onDelete={handleDelete} />"
            }
        ],
        "quiz": [
            {
                "question": "Does changing ref.current cause a re-render?",
                "options": [
                    "Yes",
                    "No"
                ],
                "answer": "No"
            },
            {
                "question": "Where are you allowed to call hooks?",
                "options": [
                    "Inside if statements",
                    "At the top level of components and custom hooks",
                    "Inside loops"
                ],
                "answer": "At the top level of components and custom hooks"
            },
            {
                "question": "Which hook remembers the result of an expensive calculation?",
                "options": [
                    "useMemo",
                    "useRef",
                    "useEffect"
                ],
                "answer": "useMemo"
            }
        ],
        "practice": [
            {
                "task": "Auto-focus a search input when the page loads.",
                "hint": "useRef plus useEffect(() => ref.current.focus(), [])."
            },
            {
                "task": "Rewrite a shopping cart that uses several useState calls to use useReducer.",
                "hint": "Actions like add, remove and clear."
            }
        ]
    },
    {
        "id": 10,
        "title": "Context API",
        "description": "Share data like the theme or logged-in user across many components without passing props through every level.",
        "topics": [
            {
                "id": 1,
                "title": "Prop Drilling",
                "description": "Passing props through many components that don't use them, just to reach a deep child, is called prop drilling. Context solves it.",
                "example": "<App user={user}>\n  <Layout user={user}>\n    <Sidebar user={user}>\n      <Avatar user={user} />   // only this one needs it"
            },
            {
                "id": 2,
                "title": "Creating a Context",
                "description": "createContext creates a context object that components can provide and read.",
                "example": "import { createContext } from \"react\";\n\nexport const ThemeContext = createContext(\"light\");"
            },
            {
                "id": 3,
                "title": "Providing a Value",
                "description": "Wrap part of the tree in the Provider and pass a value. Every component inside can read it.",
                "example": "function ThemeProvider({ children }) {\n  const [theme, setTheme] = useState(\"dark\");\n  return (\n    <ThemeContext.Provider value={{ theme, setTheme }}>\n      {children}\n    </ThemeContext.Provider>\n  );\n}"
            },
            {
                "id": 4,
                "title": "Reading with useContext",
                "description": "useContext reads the nearest provider's value. The component re-renders when that value changes.",
                "example": "function ThemeToggle() {\n  const { theme, setTheme } = useContext(ThemeContext);\n  return (\n    <button onClick={() => setTheme(theme === \"dark\" ? \"light\" : \"dark\")}>\n      {theme}\n    </button>\n  );\n}"
            },
            {
                "id": 5,
                "title": "When to Use Context",
                "description": "Use context for app-wide data such as theme, language and the logged-in user. For frequently changing or very large app state, consider a state library like Redux Toolkit or Zustand.",
                "example": "Good for context: theme, auth user, language\nConsider a library: large shopping app state, real-time data"
            }
        ],
        "quiz": [
            {
                "question": "What problem does Context solve?",
                "options": [
                    "Slow rendering",
                    "Prop drilling",
                    "CSS conflicts"
                ],
                "answer": "Prop drilling"
            },
            {
                "question": "Which hook reads a context value?",
                "options": [
                    "useContext",
                    "useProvider",
                    "useState"
                ],
                "answer": "useContext"
            }
        ],
        "practice": [
            {
                "task": "Build a light/dark theme toggle that works across the whole app using Context.",
                "hint": "Store the theme in a provider at the top of the app."
            },
            {
                "task": "Create an AuthContext that stores the logged-in user and a logout function.",
                "hint": "Provide { user, login, logout } as the value."
            }
        ]
    },
    {
        "id": 11,
        "title": "Custom Hooks",
        "description": "Extract reusable logic into your own hooks.",
        "topics": [
            {
                "id": 1,
                "title": "What is a Custom Hook?",
                "description": "A custom hook is a function whose name starts with use and that calls other hooks. It lets several components share stateful logic.",
                "example": "function useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  const toggle = () => setOn(prev => !prev);\n  return [on, toggle];\n}\n\nconst [isOpen, toggleOpen] = useToggle();"
            },
            {
                "id": 2,
                "title": "useFetch",
                "description": "Wrap data fetching with loading and error state so any component can reuse it.",
                "example": "function useFetch(url) {\n  const [data, setData] = useState(null);\n  const [error, setError] = useState(null);\n  const [loading, setLoading] = useState(true);\n\n  useEffect(() => {\n    fetch(url)\n      .then(res => res.json())\n      .then(setData)\n      .catch(setError)\n      .finally(() => setLoading(false));\n  }, [url]);\n\n  return { data, error, loading };\n}"
            },
            {
                "id": 3,
                "title": "useLocalStorage",
                "description": "Keep state in sync with localStorage so it survives page reloads.",
                "example": "function useLocalStorage(key, initial) {\n  const [value, setValue] = useState(() => {\n    const saved = localStorage.getItem(key);\n    return saved !== null ? JSON.parse(saved) : initial;\n  });\n\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value));\n  }, [key, value]);\n\n  return [value, setValue];\n}"
            },
            {
                "id": 4,
                "title": "useDebounce",
                "description": "Delay updating a value until the user stops typing, to avoid sending a request on every keystroke.",
                "example": "function useDebounce(value, delay = 500) {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => {\n    const id = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(id);\n  }, [value, delay]);\n  return debounced;\n}"
            },
            {
                "id": 5,
                "title": "Custom Hook Rules",
                "description": "Names must start with use. Each component that calls a custom hook gets its own separate state; hooks share logic, not data.",
                "example": "const [a, toggleA] = useToggle();\nconst [b, toggleB] = useToggle(); // independent from a"
            }
        ],
        "quiz": [
            {
                "question": "How must a custom hook's name start?",
                "options": [
                    "hook",
                    "use",
                    "custom"
                ],
                "answer": "use"
            },
            {
                "question": "Do two components using the same custom hook share state?",
                "options": [
                    "Yes, always",
                    "No, each gets its own state"
                ],
                "answer": "No, each gets its own state"
            }
        ],
        "practice": [
            {
                "task": "Write a useWindowWidth hook that returns the current window width and updates on resize.",
                "hint": "Add a resize listener in useEffect and remove it in the cleanup."
            },
            {
                "task": "Use a useDebounce hook to search an API only after the user stops typing.",
                "hint": "Fetch in an effect that depends on the debounced value."
            }
        ]
    },
    {
        "id": 12,
        "title": "React Router",
        "description": "Add multiple pages, links, URL parameters and navigation with React Router.",
        "topics": [
            {
                "id": 1,
                "title": "Installing and Setting Up",
                "description": "React Router maps URLs to components. createBrowserRouter defines the routes and RouterProvider renders them.",
                "example": "npm install react-router-dom\n\nconst router = createBrowserRouter([\n  { path: \"/\", element: <Home /> },\n  { path: \"/about\", element: <About /> },\n]);\n\ncreateRoot(root).render(<RouterProvider router={router} />);"
            },
            {
                "id": 2,
                "title": "Link and NavLink",
                "description": "Use Link instead of <a> to change pages without a full reload. NavLink adds an active class to the current link.",
                "example": "<Link to=\"/about\">About</Link>\n\n<NavLink to=\"/courses\" className={({ isActive }) => isActive ? \"active\" : \"\"}>\n  Courses\n</NavLink>"
            },
            {
                "id": 3,
                "title": "URL Parameters",
                "description": "Use :name in a path for dynamic parts and read them with useParams.",
                "example": "{ path: \"/courses/:courseId\", element: <Course /> }\n\nfunction Course() {\n  const { courseId } = useParams();\n  return <h1>Course: {courseId}</h1>;\n}"
            },
            {
                "id": 4,
                "title": "Nested Routes and Outlet",
                "description": "A layout route renders shared UI (like a navbar) and an Outlet where the child route appears.",
                "example": "{\n  path: \"/\",\n  element: <Layout />,\n  children: [\n    { index: true, element: <Home /> },\n    { path: \"java\", element: <Java /> },\n  ],\n}\n\nfunction Layout() {\n  return (<><Navbar /><Outlet /><Footer /></>);\n}"
            },
            {
                "id": 5,
                "title": "Navigating in Code",
                "description": "useNavigate changes the page from code, for example after a form is submitted. Navigate redirects while rendering.",
                "example": "const navigate = useNavigate();\n\nfunction handleLogin() {\n  login();\n  navigate(\"/dashboard\");\n}\n\nif (!user) return <Navigate to=\"/login\" replace />;"
            },
            {
                "id": 6,
                "title": "404 and Protected Routes",
                "description": "A path of * catches unknown URLs. A wrapper component can redirect users who are not logged in.",
                "example": "{ path: \"*\", element: <NotFound /> }\n\nfunction ProtectedRoute({ children }) {\n  const { user } = useContext(AuthContext);\n  return user ? children : <Navigate to=\"/login\" replace />;\n}"
            }
        ],
        "quiz": [
            {
                "question": "Why use Link instead of a normal <a> tag?",
                "options": [
                    "It changes the page without a full reload",
                    "It is required for styling",
                    "It opens a new tab"
                ],
                "answer": "It changes the page without a full reload"
            },
            {
                "question": "Which hook reads :id from the URL?",
                "options": [
                    "useParams",
                    "useLocation",
                    "useRoute"
                ],
                "answer": "useParams"
            },
            {
                "question": "Where does a child route render inside its layout?",
                "options": [
                    "In <Outlet />",
                    "In <Route />",
                    "In <Children />"
                ],
                "answer": "In <Outlet />"
            }
        ],
        "practice": [
            {
                "task": "Build a site with Home, Courses and Course detail pages using a shared layout.",
                "hint": "Use children routes and /courses/:courseId."
            },
            {
                "task": "Protect a Dashboard page so logged-out users are sent to /login.",
                "hint": "Wrap it in a ProtectedRoute component."
            }
        ]
    },
    {
        "id": 13,
        "title": "Styling in React",
        "description": "Style components with plain CSS, CSS Modules, Bootstrap and Tailwind CSS.",
        "topics": [
            {
                "id": 1,
                "title": "Plain CSS Files",
                "description": "Import a CSS file into a component. The styles are global, so use clear class names to avoid clashes.",
                "example": "import \"./Navbar.css\";\n\nfunction Navbar() {\n  return <nav className=\"navbar-main\">...</nav>;\n}"
            },
            {
                "id": 2,
                "title": "CSS Modules",
                "description": "A file named *.module.css gives each class a unique name, so styles apply only to that component.",
                "example": "/* Button.module.css */\n.primary { background: #0d6efd; color: white; }\n\nimport styles from \"./Button.module.css\";\n<button className={styles.primary}>Save</button>"
            },
            {
                "id": 3,
                "title": "Dynamic Class Names",
                "description": "Build className strings from state with template literals or a small helper like clsx.",
                "example": "<div className={`card ${isSelected ? \"border-primary\" : \"\"}`}>...</div>\n\nimport clsx from \"clsx\";\n<div className={clsx(\"card\", isSelected && \"border-primary\")}>...</div>"
            },
            {
                "id": 4,
                "title": "Bootstrap",
                "description": "Bootstrap gives ready-made classes for layout and components. Import its CSS once and use its classes in JSX.",
                "example": "npm install bootstrap\n\n// main.jsx\nimport \"bootstrap/dist/css/bootstrap.min.css\";\n\n<div className=\"container\">\n  <button className=\"btn btn-success\">Save</button>\n</div>"
            },
            {
                "id": 5,
                "title": "Tailwind CSS",
                "description": "Tailwind provides small utility classes that you combine directly in JSX to style elements.",
                "example": "<button className=\"bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg\">\n  Save\n</button>"
            }
        ],
        "quiz": [
            {
                "question": "What is the main benefit of CSS Modules?",
                "options": [
                    "Styles are scoped to one component",
                    "They load faster than CSS",
                    "They don't need a build tool"
                ],
                "answer": "Styles are scoped to one component"
            },
            {
                "question": "What is a CSS Module file usually named?",
                "options": [
                    "Button.css.js",
                    "Button.module.css",
                    "Button.scoped.css"
                ],
                "answer": "Button.module.css"
            }
        ],
        "practice": [
            {
                "task": "Style a Card component with CSS Modules and add a highlighted variant.",
                "hint": "Combine styles.card and styles.highlighted when a prop is true."
            },
            {
                "task": "Build a responsive navbar with Bootstrap's navbar classes.",
                "hint": "Use navbar, navbar-expand-lg and navbar-toggler."
            }
        ]
    },
    {
        "id": 14,
        "title": "Performance & Deployment",
        "description": "Make your app faster with memo, lazy loading and code splitting, then build and deploy it.",
        "topics": [
            {
                "id": 1,
                "title": "When Components Re-render",
                "description": "A component re-renders when its state changes, its parent re-renders, or a context it uses changes. Most re-renders are cheap; optimize only when something is actually slow.",
                "example": "Parent state changes -> Parent re-renders -> all children re-render by default"
            },
            {
                "id": 2,
                "title": "React.memo",
                "description": "memo skips re-rendering a component when its props have not changed.",
                "example": "const StudentRow = memo(function StudentRow({ student }) {\n  return <tr><td>{student.name}</td></tr>;\n});"
            },
            {
                "id": 3,
                "title": "Lazy Loading with Suspense",
                "description": "React.lazy loads a component's code only when it is first shown, which makes the first page load smaller. Suspense shows a fallback while it loads.",
                "example": "const Java = lazy(() => import(\"./Java\"));\n\n<Suspense fallback={<p>Loading...</p>}>\n  <Java />\n</Suspense>"
            },
            {
                "id": 4,
                "title": "React Developer Tools Profiler",
                "description": "The Profiler tab in React DevTools records renders and shows which components are slow.",
                "example": "React DevTools -> Profiler -> Record -> interact -> Stop -> check slow components"
            },
            {
                "id": 5,
                "title": "Building for Production",
                "description": "npm run build creates an optimized, minified bundle in the dist (Vite) or build folder that you upload to a host.",
                "example": "npm run build\nnpm run preview   // test the production build locally"
            },
            {
                "id": 6,
                "title": "Deploying to Vercel or Netlify",
                "description": "Connect your GitHub repository to Vercel or Netlify and they build and deploy on every push. Single page apps need a rewrite rule so every URL serves index.html.",
                "example": "// vercel.json\n{\n  \"rewrites\": [{ \"source\": \"/(.*)\", \"destination\": \"/\" }]\n}\n\n// Netlify: public/_redirects\n/*  /index.html  200"
            }
        ],
        "quiz": [
            {
                "question": "What does React.memo do?",
                "options": [
                    "Stores data in memory permanently",
                    "Skips re-rendering when props have not changed",
                    "Makes components load lazily"
                ],
                "answer": "Skips re-rendering when props have not changed"
            },
            {
                "question": "What does React.lazy help with?",
                "options": [
                    "Loading a component's code only when it is needed",
                    "Delaying state updates",
                    "Slowing down animations"
                ],
                "answer": "Loading a component's code only when it is needed"
            },
            {
                "question": "Why does a deployed React Router app need a rewrite rule?",
                "options": [
                    "So refreshing any URL serves index.html instead of a 404",
                    "To enable HTTPS",
                    "To compress images"
                ],
                "answer": "So refreshing any URL serves index.html instead of a 404"
            }
        ],
        "practice": [
            {
                "task": "Lazy-load each course page of a multi-page app and show a loading message while it loads.",
                "hint": "Wrap the routes in <Suspense fallback={...}>."
            },
            {
                "task": "Deploy a React app to Vercel or Netlify and make sure refreshing a nested URL works.",
                "hint": "Add the rewrite rule for your host."
            }
        ]
    }
]
