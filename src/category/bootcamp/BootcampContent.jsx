import React, { useContext, useState } from 'react'
import { ThemeContext } from '../../hooks/ThemeContext'

// Shows text between `backticks` as inline code
let RichText = ({ children }) =>
    children.split("`").map((part, i) => (i % 2 === 1 ? <code key={i}>{part}</code> : part))

let CodeBlock = ({ code }) => {
    let { theme } = useContext(ThemeContext)
    let [copied, setCopied] = useState(false)
    let copyCode = () => {
        navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 800)
    }

    return (
        <div className={`rounded-3 p-3 mb-3 d-flex justify-content-between align-items-start ${theme === "dark" ? "bg-black" : "bg-light border"}`}>
            <pre className="mb-0 overflow-auto w-100">
                <code className={theme === "dark" ? "text-warning" : "text-danger"}>{code}</code>
            </pre>
            <button className={`btn btn-sm border-0 ms-3 ${theme === "dark" ? "btn-outline-light" : "btn-outline-dark"}`} aria-label="Copy code" onClick={copyCode}>
                <i className={`bi ${copied ? "bi-clipboard-check" : "bi-clipboard"}`}></i>
            </button>
        </div>
    )
}

let Block = ({ block }) => {
    if (block.code) return <CodeBlock code={block.code} />

    if (block.output) {
        return (
            <div className="mb-3">
                {block.label !== "" && <small className="text-secondary fw-semibold">{block.label || "Output"}</small>}
                <pre className="border-start border-3 border-success ps-3 py-1 mb-0 overflow-auto">{block.output}</pre>
            </div>
        )
    }

    if (block.table) {
        return (
            <div className="table-responsive mb-3">
                <table className="table table-bordered align-middle mb-0">
                    <thead>
                        <tr>{block.table.head.map((cell, i) => <th key={i}>{cell}</th>)}</tr>
                    </thead>
                    <tbody>
                        {block.table.rows.map((row, r) => (
                            <tr key={r}>{row.map((cell, i) => <td key={i}><RichText>{cell}</RichText></td>)}</tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )
    }

    if (block.list || block.steps) {
        let List = block.steps ? "ol" : "ul"
        return <List>{(block.list || block.steps).map((item, i) => <li key={i} className="mb-1"><RichText>{item}</RichText></li>)}</List>
    }

    return <p><RichText>{block.text}</RichText></p>
}

let Sections = ({ sections }) => sections.map(section => (
    <section key={section.title} className="my-5">
        <h4 className="fw-bold mb-3">{section.title}</h4>
        {section.blocks.map((block, i) => <Block key={i} block={block} />)}
    </section>
))

// Hidden until the student clicks it
let Reveal = ({ label, children }) => (
    <details className="my-2">
        <summary className="text-primary fw-semibold">{label}</summary>
        <div className="mt-2">{children}</div>
    </details>
)

// A titled list at the end of a day; shows nothing when the day doesn't have it.
// `answers` (optional) are lists of blocks in the same order as the items.
let EndList = ({ title, icon, items, answers, List = "ul" }) => items ? (
    <section className="my-5">
        <h4 className="mb-3"><i className={`bi ${icon}`}></i> {title}</h4>
        <List>
            {items.map((item, i) => (
                <li key={i} className="mb-2">
                    <RichText>{item}</RichText>
                    {answers && (
                        <Reveal label="Show answer">
                            {answers[i].map((block, b) => <Block key={b} block={block} />)}
                        </Reveal>
                    )}
                </li>
            ))}
        </List>
    </section>
) : null

let levelColors = { Easy: "success", Medium: "warning", Hard: "danger" }

let Practice = ({ problems, starter }) => problems ? (
    <section className="my-5">
        <h4 className="mb-3"><i className="bi bi-code-slash text-primary"></i> Practice problems</h4>
        <p>Try each problem for at least 15 minutes before you open the hint, and write your own version before you open the solution. The programs read their input without asking for it, as on CodeChef, so just type the input and press Enter.</p>
        {starter && (
            <div className="border rounded-3 p-3 mb-3">
                <h5 className="fw-semibold">Starter code</h5>
                <p>Today's programs all begin with the same code from the notes. Copy it to the top of your file, then write your function and <code>main</code> below it. The solutions show only the part you write.</p>
                <Reveal label="Show starter code"><CodeBlock code={starter} /></Reveal>
            </div>
        )}
        {problems.map((problem, i) => (
            <div key={problem.title} className="border rounded-3 p-3 mb-3">
                <h5 className="fw-semibold">
                    {i + 1}. {problem.title} <span className={`badge text-bg-${levelColors[problem.level]} fs-6 fw-normal ms-1`}>{problem.level}</span>
                </h5>
                <p><RichText>{problem.task}</RichText></p>
                {problem.input && <Block block={{ label: "Sample input", output: problem.input }} />}
                <Block block={{ label: "Expected output", output: problem.output }} />
                <Reveal label="Show hint"><p><RichText>{problem.hint}</RichText></p></Reveal>
                <Reveal label="Show solution"><CodeBlock code={problem.solution} /></Reveal>
            </div>
        ))}
    </section>
) : null

let Callout = ({ title, icon, color, text }) => text ? (
    <div className={`border-start border-4 border-${color} ps-3 my-4`}>
        <strong><i className={`bi ${icon} text-${color}`}></i> {title}:</strong> <RichText>{text}</RichText>
    </div>
) : null

let BootcampContent = ({ data }) => (
    // key: start every day with fresh blocks (e.g. no leftover "copied" icon)
    <div key={data.slug}>
        <h2 className="fw-bold">{data.title}</h2>
        <p className="text-secondary">{data.phase}</p>
        {data.intro && <p><RichText>{data.intro}</RichText></p>}

        <Sections sections={data.sections} />

        <Callout title="Real-world use" icon="bi-globe2" color="info" text={data.realWorld} />
        <Callout title="AI activity" icon="bi-robot" color="warning" text={data.aiActivity} />

        <EndList title="Common mistakes" icon="bi-exclamation-triangle-fill text-danger" items={data.mistakes} />
        <EndList title="Self-check" icon="bi-check2-square text-success" items={data.selfCheck} answers={data.answers} List="ol" />
        <Practice problems={data.practice} starter={data.starter} />
        <EndList title="Checklist" icon="bi-list-check text-success" items={data.checklist} />

        {data.appendix && (
            <div className="border-top pt-4 mt-5">
                <h3 className="fw-bold">{data.appendix.title}</h3>
                <p className="text-secondary">{data.appendix.intro}</p>
                <Sections sections={data.appendix.sections} />
            </div>
        )}

        {data.next && <p><strong>Next:</strong> {data.next}</p>}
    </div>
)

export default BootcampContent;
