import React, { memo }  from 'react'

let ProgressBar=memo(({ steps, activeStep, setActiveStep }) => {
    return (
        <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap">
            <span><i className="bi bi-align-start"></i></span>
            {steps.map((step, index) => (
                <React.Fragment key={index}>
                    <div className="flex-grow-1 mx-2" style={{ height: "2px", background: "var(--line)" }}></div>
                    <button
                        onClick={() => setActiveStep(step.key)}
                        className={`pill accent-violet ${activeStep === step.key ? "active" : ""}`}
                        style={{ whiteSpace: "nowrap" }}>
                        {step.label}
                    </button>
                </React.Fragment>
            ))}
            <div className="flex-grow-1 mx-2" style={{ height: "2px", background: "var(--line)" }}></div>
            <span><i className="bi bi-align-end"></i></span>
        </div>
    )
})

export default ProgressBar;
