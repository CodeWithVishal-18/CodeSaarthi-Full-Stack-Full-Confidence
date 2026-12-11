import React, { memo } from 'react'
import { Link } from 'react-router-dom'
import SyllabusCard from './SyllabusCard'
import { SyllabusData } from './SyllabusData'
import { bootcampDays } from '../category/bootcamp/bootcampData'
import DayProgress from '../category/bootcamp/DayProgress'
import { useProgress } from '../hooks/useProgress'

let sections = [
  { title: "15 Days Bootcamp", icon: "bi-calendar-check", accent: "mint", items: SyllabusData.bootcamps },
  { title: "Full Stack Syllabus", icon: "bi-stack", accent: "pink", items: SyllabusData.categories },
  { title: "Cheatsheets & Interview Preparation", icon: "bi-lightning-charge-fill", accent: "yellow", items: SyllabusData.cheatsheets }
]

let Home = memo(() => {
  let { done } = useProgress()
  let isOpen = day => !done.includes(day.slug)
  // The day after the last finished one; if there is none, any day that was skipped
  let last = bootcampDays.map(day => done.includes(day.slug)).lastIndexOf(true)
  let nextDay = bootcampDays.slice(last + 1).find(isOpen) || bootcampDays.find(isOpen)
  let started = last !== -1

  let action = "Start the bootcamp"
  if (started) action = nextDay ? `Continue with ${nextDay.title.split(":")[0]}` : "Revise the bootcamp"

  return (
    <div className="py-5">
      <div className="hero">
        <span className="pill accent-pink mb-3">Learn. Build. Repeat. 🚀</span>
        <h1>Learn to code,<br />one small win at a time</h1>
        <p className="fs-5 mb-4">New to programming? Start with the 15-day C & DSA bootcamp. No experience needed.</p>
        <Link to={`/bootcamp/${(nextDay || bootcampDays[0]).slug}`} className="btn btn-primary btn-lg px-4">
          {action} <i className="bi bi-arrow-right"></i>
        </Link>
        {started && <div className="mt-4" style={{ maxWidth: "420px" }}><DayProgress /></div>}
      </div>
      {sections.map(section => (
        <section key={section.title} className="mt-5">
          <h2 className={`mb-4 d-flex align-items-center gap-3 accent-${section.accent}`}>
            <span className="icon-chip"><i className={`bi ${section.icon}`}></i></span> {section.title}
          </h2>
          <div className="row g-3"><SyllabusCard categoryArray={section.items} /></div>
        </section>
      ))}
    </div>
  )
})

export default Home;
