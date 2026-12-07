import React from 'react'
import CoursePage from '../CoursePage'
import { springBootCourse } from './springBootData'

let SpringBoot = () => (
    <CoursePage
        course={springBootCourse}
        heading="Spring Boot Topics"
        icon={<i className="bi bi-leaf" style={{ color: "#6db33f" }}></i>}
        basePath="/springboot"
    />
)

export default SpringBoot;
