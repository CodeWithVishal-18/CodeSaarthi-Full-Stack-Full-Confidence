import React from 'react';
import ReactDOM from 'react-dom/client';
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap/dist/js/bootstrap.min.js"
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fontsource-variable/nunito";
import "@fontsource-variable/jetbrains-mono";
import "./App.css"
import "./theme.css"

import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import App from './App';
import Home from './home/Home.jsx';
import SQL from './category/sql/SQL.jsx';
import SQLCheatsheat from './category/sql/SQLCheatsheat.jsx';
import ThemeProvider from './hooks/ThemeContext.js';
import HTML from './category/html/HTML.jsx';
import CSS from './category/css/CSS.jsx';
import JavaScript from './category/javascript/JavaScript.jsx';
import ReactCourse from './category/react/ReactCourse.jsx';
import Java from './category/java/Java.jsx';
import SpringBoot from './category/springboot/SpringBoot.jsx';
import Bootcamp from './category/bootcamp/Bootcamp.jsx';
import WorkingWindow from './WorkingWindow.jsx';
import LogicBuilding from './category/logicBuilding/LogicBuilding.jsx';

let routes = createBrowserRouter([
  {
    path: "/",
    element: <App />, children: [
      { index: true, element: <Home /> },
      { path: "html/:topicSlug?", element: <HTML /> },
      { path: "css/:topicSlug?", element: <CSS /> },
      { path: "javascript/:topicSlug?", element: <JavaScript /> },
      { path: "react/:topicSlug?", element: <ReactCourse /> },
      { path: "sql/:topicSlug?", element: <SQL /> },
      { path: "java/:topicSlug?", element: <Java /> },
      { path: "springboot/:topicSlug?", element: <SpringBoot /> },
      { path: "bootcamp/:topicSlug?", element: <Bootcamp /> },
      { path: "sqlcheatsheet", element: <SQLCheatsheat /> },
      { path: "logic_building", element: <LogicBuilding /> },
      { path: "sorryy", element: <WorkingWindow /> },
      { path: "*", element: <Navigate to="/" replace /> }
    ]
  }
])
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ThemeProvider><RouterProvider router={routes} /></ThemeProvider>);