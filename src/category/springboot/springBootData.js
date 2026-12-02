/* eslint-disable no-template-curly-in-string -- examples show ${...} placeholders as text */
export let springBootCourse = [
    {
        "id": 1,
        "title": "Introduction",
        "description": "Learn what Spring and Spring Boot are, and why Spring Boot is the most popular way to build Java backends.",
        "topics": [
            {
                "id": 1,
                "title": "What is Spring?",
                "description": "Spring is a Java framework for building applications. It manages your objects for you (Inversion of Control) and provides modules for web, data, security and more.",
                "example": "Spring modules:\n- Spring Core (IoC / DI)\n- Spring Web (REST APIs)\n- Spring Data (databases)\n- Spring Security (login and access)"
            },
            {
                "id": 2,
                "title": "What is Spring Boot?",
                "description": "Spring Boot is built on top of Spring. It removes most setup work with auto-configuration, starter dependencies and an embedded server, so you can run an app with one command.",
                "example": "Spring       -> lots of manual configuration\nSpring Boot  -> sensible defaults, runs out of the box"
            },
            {
                "id": 3,
                "title": "Auto-configuration",
                "description": "Spring Boot looks at the libraries on your classpath and configures beans automatically. For example, adding a database driver sets up a DataSource for you.",
                "example": "// Add spring-boot-starter-data-jpa + a MySQL driver\n// -> Spring Boot creates the DataSource, EntityManager\n//    and transaction manager automatically"
            },
            {
                "id": 4,
                "title": "Starter Dependencies",
                "description": "Starters are bundles of dependencies for a feature. One starter brings in everything needed with compatible versions.",
                "example": "<dependency>\n    <groupId>org.springframework.boot</groupId>\n    <artifactId>spring-boot-starter-web</artifactId>\n</dependency>"
            },
            {
                "id": 5,
                "title": "Embedded Server",
                "description": "Spring Boot apps include a server (Tomcat by default), so you run them as a normal Java program instead of deploying to a separate server.",
                "example": "mvn spring-boot:run\n// Tomcat started on port 8080"
            }
        ],
        "quiz": [
            {
                "question": "What does Spring Boot add on top of Spring?",
                "options": [
                    "A new programming language",
                    "Auto-configuration, starters and an embedded server",
                    "A frontend framework"
                ],
                "answer": "Auto-configuration, starters and an embedded server"
            },
            {
                "question": "Which server does Spring Boot embed by default?",
                "options": [
                    "Tomcat",
                    "Apache HTTP Server",
                    "Nginx"
                ],
                "answer": "Tomcat"
            }
        ],
        "practice": [
            {
                "task": "List three starters you would need for a REST API that stores data in MySQL.",
                "hint": "Think web, data-jpa and the MySQL driver."
            },
            {
                "task": "Write down two differences between a plain Spring app and a Spring Boot app.",
                "hint": "Compare configuration and how the app is run."
            }
        ]
    }
]
