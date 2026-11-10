import React from 'react'
import CoursePage from '../CoursePage'
import { sqlData } from './sqlData'

let SQL = () => (
    <CoursePage
        course={sqlData}
        heading="SQL Topics"
        icon={<i className="bi bi-filetype-sql" style={{ color: "orange" }}></i>}
        basePath="/sql"
    />
)

export default SQL;
