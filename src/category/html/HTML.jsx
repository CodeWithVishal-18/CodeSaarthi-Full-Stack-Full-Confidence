import React from 'react'
import CoursePage from '../CoursePage'
import { htmlCourse } from './htmlData'

let HTML = () => (
    <CoursePage
        course={htmlCourse}
        heading="HTML Topics"
        icon={<i className="bi bi-filetype-html text-danger"></i>}
        basePath="/html"
    />
)

export default HTML;
