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
                <small className="text-secondary fw-semibold">{block.label || "Output"}</small>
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

let BootcampContent = ({ data }) => {
    if (!data.sections) {
        return (
            <>
                <h2 className="fw-bold">{data.title}</h2>
                <p className="text-secondary mt-3"><i className="bi bi-hourglass-split text-warning"></i> Notes for this day are coming soon.</p>
            </>
        )
    }

    return (
        // key: start every day with fresh blocks (e.g. no leftover "copied" icon)
        <div key={data.slug}>
            <h2 className="fw-bold">{data.title}</h2>
            <p className="text-secondary">{data.phase}</p>

            {data.sections.map(section => (
                <section key={section.title} className="my-5">
                    <h4 className="fw-bold mb-3">{section.title}</h4>
                    {section.blocks.map((block, i) => <Block key={i} block={block} />)}
                </section>
            ))}

            <section className="my-5">
                <h4 className="mb-3"><i className="bi bi-exclamation-triangle-fill text-danger"></i> Common mistakes</h4>
                <ul>{data.mistakes.map((item, i) => <li key={i} className="mb-2"><RichText>{item}</RichText></li>)}</ul>
            </section>

            <section className="my-5">
                <h4 className="mb-3"><i className="bi bi-check2-square text-success"></i> Self-check</h4>
                <ol>{data.selfCheck.map((item, i) => <li key={i} className="mb-2"><RichText>{item}</RichText></li>)}</ol>
            </section>

            {data.next && <p><strong>Next:</strong> {data.next}</p>}
        </div>
    )
}

export default BootcampContent;
