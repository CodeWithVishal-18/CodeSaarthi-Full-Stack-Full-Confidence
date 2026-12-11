import React, { memo, useContext } from 'react'
import { Link } from 'react-router-dom'
import { ThemeContext } from './hooks/ThemeContext'

let Navbar = memo(() => {
    let { theme, setTheme } = useContext(ThemeContext)
    let other = theme === "dark" ? "light" : "dark"
    return (
        <nav className="navbar navbar-expand site-nav fixed-top">
            <div className="container-fluid">
                <Link className="navbar-brand" to={"/"}><span className='codeColorLogo'>Code</span><span className='saarthiColorLogo'>Saarthi</span></Link>
                <ul className="navbar-nav me-auto">
                    <li className="nav-item">
                        <Link className="nav-link active fw-semibold" to={"/"}>Home</Link>
                    </li>
                </ul>
                <button className="theme-toggle" aria-label={`Switch to ${other} mode`} onClick={() => setTheme(other)}>
                    <i className={`bi ${theme === "dark" ? "bi-brightness-high-fill" : "bi-moon-stars-fill"} fs-5`}></i>
                </button>
            </div>
        </nav>
    )
})

export default Navbar;
