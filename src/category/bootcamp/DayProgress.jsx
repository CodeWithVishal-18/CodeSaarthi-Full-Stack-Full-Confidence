import React from 'react'
import { bootcampDays } from './bootcampData'
import { useProgress } from '../../hooks/useProgress'

let DayProgress = () => {
    let { done } = useProgress()
    let total = bootcampDays.length
    let count = bootcampDays.filter(day => done.includes(day.slug)).length
    return (
        <div>
            <div className="d-flex justify-content-between small fw-bold mb-1">
                <span>{count === total ? "Bootcamp complete! 🏆" : "Your progress"}</span>
                <span>{count} of {total} done</span>
            </div>
            <div className="day-progress" role="progressbar" aria-label="Bootcamp progress" aria-valuenow={count} aria-valuemin={0} aria-valuemax={total}>
                <div style={{ width: `${count / total * 100}%` }}></div>
            </div>
        </div>
    )
}

export default DayProgress;
