import React, { useState } from 'react'

// Code with a copy button, used on every course page
let CodeBlock = ({ code }) => {
    let [copied, setCopied] = useState(false)
    let copyCode = () => {
        navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 800)
    }

    return (
        <div className="code-box mb-3">
            <pre><code>{code}</code></pre>
            <button aria-label="Copy code" onClick={copyCode}>
                <i className={`bi ${copied ? "bi-clipboard-check" : "bi-clipboard"}`}></i>
            </button>
        </div>
    )
}

export default CodeBlock;
