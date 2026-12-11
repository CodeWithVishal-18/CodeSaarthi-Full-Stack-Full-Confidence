import React from 'react'
import CoursePage from '../CoursePage'
import { javaCourse } from './javaData'

let Java = () => (
    <CoursePage
        course={javaCourse}
        heading="Java Topics"
        icon={<i className="bi bi-filetype-java text-danger"></i>}
        basePath="/java"
    />
)

export default Java;
