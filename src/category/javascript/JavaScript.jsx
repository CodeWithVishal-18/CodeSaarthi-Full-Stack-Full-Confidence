import React from 'react'
import CoursePage from '../CoursePage'
import { javaScript } from './javaScript'

let JavaScript = () => (
  <CoursePage
    course={javaScript}
    heading="JavaScript Topics"
    icon={<i className="bi bi-javascript text-warning"></i>}
    basePath="/javascript"
  />
)

export default JavaScript;
