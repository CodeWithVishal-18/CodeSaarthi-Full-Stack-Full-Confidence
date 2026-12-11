import React, { memo } from 'react'
import { Link } from 'react-router-dom';

let SyllabusCard = memo(({ categoryArray }) => categoryArray.map(item => (
    <div className="col-12 col-md-6 col-lg-3" key={item.id}>
        <Link to={item.route} className={`course-card accent-${item.accent}`}>
            <div className="d-flex justify-content-between align-items-start mb-3">
                <span className="icon-chip"><i className={`bi ${item.icon}`}></i></span>
                {item.status === "active"
                    ? <span className="pill accent-mint">Active</span>
                    : <span className="pill accent-pink">Beta</span>}
            </div>
            <h5>{item.title}</h5>
            <p className="text-secondary mb-0">{item.description}</p>
        </Link>
    </div>
)))

export default SyllabusCard;
