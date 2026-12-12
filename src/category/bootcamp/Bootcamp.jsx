import React from 'react'
import CoursePage from '../CoursePage'
import BootcampContent from './BootcampContent'
import { bootcampDays } from './bootcampData'

let Bootcamp = () => (
    <CoursePage
        course={bootcampDays}
        heading="C & DSA Bootcamp"
        icon={<i className="bi bi-calendar-check text-success"></i>}
        basePath="/bootcamp"
        Content={BootcampContent}
    />
)

export default Bootcamp;
