import React, { memo, useEffect, useMemo, useRef } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import SideBar from './SideBar'
import FrontendContent from './FrontendContent'

// "GROUP BY & HAVING" -> "group-by-having"
export let slugify = (text) =>
    text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")

/**
 * Shared layout for a course: topic sidebar, content and Previous/Next.
 * The current topic lives in the URL as `${basePath}/:topicSlug`.
 *
 * course   - array of topic objects ({ title, description, topics, quiz, practice })
 * heading  - sidebar heading, e.g. "HTML Topics"
 * icon     - element shown before the heading
 * basePath - route of the course, e.g. "/html"
 * Content  - component that renders one topic (default: FrontendContent)
 * doneKeys - slugs of finished topics, ticked in the sidebar (optional)
 *
 * A topic can set its own `slug`; otherwise it is made from the title.
 */
let CoursePage = memo(({ course, heading, icon, basePath, Content = FrontendContent, doneKeys }) => {
    let { topicSlug } = useParams()
    let navigate = useNavigate()
    let sidebar = useRef(null)

    let topics = useMemo(
        () => course.map(item => ({ key: item.slug || slugify(item.title), label: item.title })),
        [course]
    )
    let activeIndex = topics.findIndex(t => t.key === topicSlug)

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" })
        // Keep the current topic visible in a long sidebar
        let current = sidebar.current?.querySelector(".list-group-item.active")
        if (current) sidebar.current.scrollTop = current.offsetTop - sidebar.current.clientHeight / 2
    }, [topicSlug])

    // No topic or an unknown one in the URL -> go to the first topic
    if (activeIndex === -1) {
        return <Navigate to={`${basePath}/${topics[0].key}`} replace />
    }

    let data = course[activeIndex]
    let goTo = (index) => navigate(`${basePath}/${topics[index].key}`)

    return (
        <div className="row mt-4">
            <div className="col-lg-3 mb-3">
                <div className="sidebar-sticky" ref={sidebar}>
                    <h5 className="mb-3">{icon} {heading}</h5>
                    <SideBar topics={topics} active={topics[activeIndex].key} doneKeys={doneKeys} onSelect={(key) => navigate(`${basePath}/${key}`)} />
                </div>
            </div>
            <div className="col-lg-9">
                <Content data={data} />
                <div className="d-flex justify-content-between border-top pt-4 mt-5 mb-3">
                    <button className="btn btn-outline-secondary" disabled={activeIndex === 0} onClick={() => goTo(activeIndex - 1)} > <i className="bi bi-chevron-double-left"></i> Previous </button>
                    <span className="text-secondary"> {activeIndex + 1} / {topics.length} </span>
                    <button className="btn btn-primary" disabled={activeIndex === topics.length - 1} onClick={() => goTo(activeIndex + 1)} > Next <i className="bi bi-chevron-double-right"></i> </button>
                </div>
            </div>
        </div>
    )
})

export default CoursePage;
