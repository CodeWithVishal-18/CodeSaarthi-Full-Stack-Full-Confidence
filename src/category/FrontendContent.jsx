import React, { memo, useEffect, useState } from "react";
import CodeBlock from "./CodeBlock";

let FrontendContent = memo(({ data }) => {
    let [selected, setSelected] = useState({});
    let [submitted, setSubmitted] = useState(false);
    useEffect(() => {
        setSelected({});
        setSubmitted(false);
    }, [data]);

    return (
        <>
            <h2 className="fw-bold">{data.title}</h2>
            <p className="text-secondary">{data.description}</p>
            <div className="my-4">
                {data.topics.map((item) => (
                    <div key={item.id} className="card no-lift mb-4">
                        <div className="card-body">
                            <h5 className="fw-bold">{item.title}</h5>
                            <p className="text-secondary">{item.description}</p>

                            {item.example && <CodeBlock code={item.example} />}
                        </div>
                    </div>
                ))}
            </div>
            {data.quiz && (
                <div className="mt-5">
                    <h4 className="mb-3 d-flex align-items-center gap-2 accent-violet"><span className="icon-chip"><i className="bi bi-question-octagon-fill"></i></span> Quiz</h4>
                    {data.quiz.map((q, index) => (
                        <div key={index} className="mb-4">
                            <p className="fw-semibold">{index + 1}. {q.question}</p>
                            {q.options.map((opt, i) => (
                                <label key={i} className="quiz-option">
                                    <input type="radio" name={`q${index}`} value={opt} checked={selected[index] === opt} onChange={() => setSelected({ ...selected, [index]: opt })} />
                                    <span>{opt}</span>
                                </label>
                            ))}

                            {submitted && (
                                <p className={`fw-bold ${selected[index] === q.answer ? "text-success" : "text-danger"}`}>{selected[index] === q.answer ? "Correct!" : `Correct: ${q.answer}`}</p>
                            )}
                        </div>
                    ))}
                    <button className="btn btn-success" onClick={() => setSubmitted(true)} > Submit Quiz</button>
                </div>
            )}
            {data.practice && (
                <div className="mt-5">
                    <h4 className="mb-3 d-flex align-items-center gap-2 accent-mint"><span className="icon-chip"><i className="bi bi-pencil-square"></i></span> Practice</h4>

                    {data.practice.map((item, index) => (
                        <div key={index} className="card no-lift mb-3 p-3">
                            <p className="fw-semibold">{item.task}</p>
                            <small className="text-secondary"><i className="bi bi-lightbulb-fill text-warning"></i> {item.hint}</small>
                        </div>
                    ))}
                </div>
            )}
        </>
    )
})

export default FrontendContent;