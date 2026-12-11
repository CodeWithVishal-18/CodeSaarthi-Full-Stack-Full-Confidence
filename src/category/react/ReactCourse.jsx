import React from 'react'
import CoursePage from '../CoursePage'
import { reactCourse } from './reactData'

let ReactCourse = () => (
    <CoursePage
        course={reactCourse}
        heading="React Topics"
        icon={<i className="bi bi-filetype-jsx" style={{ color: "#61dafb" }}></i>}
        basePath="/react"
    />
)

export default ReactCourse;
