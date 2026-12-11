import React, { useState } from 'react'
import { useProgress } from '../../hooks/useProgress'

// Confetti pieces fly out in a circle from the middle of the button
let colors = ["violet", "pink", "mint", "peach", "sky", "yellow"]
let pieces = Array.from({ length: 24 }, (_, i) => {
    let angle = i / 24 * 2 * Math.PI
    let distance = 70 + (i % 4) * 28
    return {
        color: colors[i % colors.length],
        style: { "--x": `${Math.round(Math.cos(angle) * distance)}px`, "--y": `${Math.round(Math.sin(angle) * distance)}px` }
    }
})

let MarkDone = ({ slug }) => {
    let { done, toggleDay } = useProgress()
    let [celebrate, setCelebrate] = useState(false)
    let isDone = done.includes(slug)

    let onClick = () => {
        setCelebrate(!isDone) // only when marking as done, not when undoing it
        toggleDay(slug)
    }

    return (
        <div className="text-center my-5">
            <div className="position-relative d-inline-block">
                <button className={`btn btn-lg px-4 ${isDone ? "btn-success" : "btn-primary"}`} onClick={onClick}>
                    <i className={`bi ${isDone ? "bi-check-circle-fill" : "bi-circle"} me-2`}></i>
                    {isDone ? "Done! Great work" : "Mark day as done"}
                </button>
                {celebrate && (
                    <span className="confetti" aria-hidden="true">
                        {pieces.map((piece, i) => <i key={i} className={`accent-${piece.color}`} style={piece.style}></i>)}
                    </span>
                )}
            </div>
            <p className="small text-secondary mt-2 mb-0">{isDone ? "Click again to undo." : "Your progress is saved in this browser."}</p>
        </div>
    )
}

export default MarkDone;
