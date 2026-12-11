import React from 'react'
import CoursePage from '../CoursePage'
import BootcampContent from './BootcampContent'
import { bootcampDays } from './bootcampData'
import { useProgress } from '../../hooks/useProgress'

let Bootcamp = () => {
    let { done } = useProgress()
    return (
        <CoursePage
            course={bootcampDays}
            heading="C & DSA Bootcamp"
            icon={<i className="bi bi-calendar-check text-success"></i>}
            basePath="/bootcamp"
            Content={BootcampContent}
            doneKeys={done}
        />
    )
}

export default Bootcamp;
