import React from 'react'
import CodeBlock from '../CodeBlock'
import DayProgress from './DayProgress'
import MarkDone from './MarkDone'

// Shows text between `backticks` as inline code
let RichText = ({ children }) =>
    children.split("`").map((part, i) => (i % 2 === 1 ? <code key={i}>{part}</code> : part))

let Block = ({ block }) => {
    if (block.code) return <CodeBlock code={block.code} />

    if (block.output) {
        return (
            <div className="mb-3">
                {block.label !== "" && <small className="text-secondary fw-semibold">{block.label || "Output"}</small>}
                <pre className="output-box">{block.output}</pre>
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
    <section key={section.title} className="my-5 notes-section">
        <h4 className="mb-3">{section.title}</h4>
        {section.blocks.map((block, i) => <Block key={i} block={block} />)}
    </section>
))

// Section title with a coloured icon
let Heading = ({ icon, accent, children }) => (
    <h4 className={`mb-3 d-flex align-items-center gap-2 accent-${accent}`}>
        <span className="icon-chip"><i className={`bi ${icon}`}></i></span> {children}
    </h4>
)

// Hidden until the student clicks it
let Reveal = ({ label, children }) => (
    <details className="my-2 reveal">
        <summary>{label}</summary>
        <div className="mt-2">{children}</div>
    </details>
)

// A titled list at the end of a day; shows nothing when the day doesn't have it.
// `answers` (optional) are lists of blocks in the same order as the items.
let EndList = ({ title, icon, accent, items, answers, List = "ul" }) => items ? (
    <section className="my-5">
        <Heading icon={icon} accent={accent}>{title}</Heading>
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

let levelAccents = { Easy: "mint", Medium: "yellow", Hard: "pink" }

let Practice = ({ problems, starter }) => problems ? (
    <section className="my-5">
        <Heading icon="bi-code-slash" accent="violet">Practice problems</Heading>
        <p>Try each problem for at least 15 minutes before you open the hint, and write your own version before you open the solution. The programs read their input without asking for it, as on CodeChef, so just type the input and press Enter.</p>
        {starter && (
            <div className="card no-lift p-3 mb-3">
                <h5>Starter code</h5>
                <p>Today's programs all begin with the same code from the notes. Copy it to the top of your file, then write your function and <code>main</code> below it. The solutions show only the part you write.</p>
                <Reveal label="Show starter code"><CodeBlock code={starter} /></Reveal>
            </div>
        )}
        {problems.map((problem, i) => (
            <div key={problem.title} className="card no-lift p-3 mb-3">
                <h5>
                    {i + 1}. {problem.title} <span className={`pill accent-${levelAccents[problem.level]} ms-1`}>{problem.level}</span>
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

let Callout = ({ title, icon, accent, text }) => text ? (
    <div className={`callout accent-${accent} my-3`}>
        <strong><i className={`bi ${icon}`}></i> {title}:</strong> <RichText>{text}</RichText>
    </div>
) : null

let BootcampContent = ({ data }) => (
    // key: start every day with fresh blocks (e.g. no leftover "copied" icon)
    <div key={data.slug}>
        <DayProgress />
        <span className="pill accent-pink mt-4 mb-2">{data.phase}</span>
        <h2>{data.title}</h2>
        {data.intro && <p><RichText>{data.intro}</RichText></p>}

        <Sections sections={data.sections} />

        <Callout title="Real-world use" icon="bi-globe2" accent="sky" text={data.realWorld} />
        <Callout title="AI activity" icon="bi-robot" accent="peach" text={data.aiActivity} />

        <EndList title="Common mistakes" icon="bi-exclamation-triangle-fill" accent="pink" items={data.mistakes} />
        <EndList title="Self-check" icon="bi-check2-square" accent="mint" items={data.selfCheck} answers={data.answers} List="ol" />
        <Practice problems={data.practice} starter={data.starter} />
        <EndList title="Checklist" icon="bi-list-check" accent="sky" items={data.checklist} />

        {data.appendix && (
            <div className="border-top pt-4 mt-5">
                <h3>{data.appendix.title}</h3>
                <p className="text-secondary">{data.appendix.intro}</p>
                <Sections sections={data.appendix.sections} />
            </div>
        )}

        {data.next && <p><strong>Next:</strong> {data.next}</p>}

        <MarkDone slug={data.slug} />
    </div>
)

export default BootcampContent;
