import React from 'react'
import CoursePage from '../CoursePage'
import { cssCourse } from './cssData'

let CSS = () => (
    <CoursePage
        course={cssCourse}
        heading="CSS Topics"
        icon={<i className="bi bi-filetype-css text-primary"></i>}
        basePath="/css"
    />
)

export default CSS;
