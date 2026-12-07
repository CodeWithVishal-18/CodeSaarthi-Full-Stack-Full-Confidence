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
    },
    {
        "id": 2,
        "title": "Project Setup",
        "description": "Create a Spring Boot project with Spring Initializr, understand its structure and run it.",
        "topics": [
            {
                "id": 1,
                "title": "Spring Initializr",
                "description": "start.spring.io generates a ready-to-run project. Choose Maven or Gradle, Java version, group, artifact and dependencies, then download and open it in your IDE.",
                "example": "Project: Maven\nLanguage: Java\nSpring Boot: 3.x\nGroup: com.codesaarthi\nArtifact: studentapi\nDependencies: Spring Web, Spring Data JPA, MySQL Driver, Lombok"
            },
            {
                "id": 2,
                "title": "Project Structure",
                "description": "Code goes in src/main/java, settings in src/main/resources and tests in src/test/java. pom.xml lists dependencies.",
                "example": "studentapi/\n├── pom.xml\n└── src/\n    ├── main/\n    │   ├── java/com/codesaarthi/studentapi/\n    │   │   └── StudentapiApplication.java\n    │   └── resources/\n    │       └── application.properties\n    └── test/java/..."
            },
            {
                "id": 3,
                "title": "The Main Class",
                "description": "@SpringBootApplication turns on auto-configuration and component scanning. SpringApplication.run starts the app.",
                "example": "@SpringBootApplication\npublic class StudentapiApplication {\n    public static void main(String[] args) {\n        SpringApplication.run(StudentapiApplication.class, args);\n    }\n}"
            },
            {
                "id": 4,
                "title": "Running the App",
                "description": "Run the main class from your IDE or use Maven. The app starts on port 8080 by default.",
                "example": "./mvnw spring-boot:run\n\n// or build a jar and run it\n./mvnw clean package\njava -jar target/studentapi-0.0.1-SNAPSHOT.jar"
            },
            {
                "id": 5,
                "title": "Spring Boot DevTools",
                "description": "DevTools restarts the app automatically when you change code, which speeds up development.",
                "example": "<dependency>\n    <groupId>org.springframework.boot</groupId>\n    <artifactId>spring-boot-devtools</artifactId>\n    <scope>runtime</scope>\n    <optional>true</optional>\n</dependency>"
            }
        ],
        "quiz": [
            {
                "question": "Which annotation marks the main Spring Boot class?",
                "options": [
                    "@SpringBootApplication",
                    "@MainClass",
                    "@EnableSpring"
                ],
                "answer": "@SpringBootApplication"
            },
            {
                "question": "What is the default port of a Spring Boot web app?",
                "options": [
                    "3000",
                    "8080",
                    "5432"
                ],
                "answer": "8080"
            },
            {
                "question": "Where do configuration files like application.properties go?",
                "options": [
                    "src/main/java",
                    "src/main/resources",
                    "src/test/java"
                ],
                "answer": "src/main/resources"
            }
        ],
        "practice": [
            {
                "task": "Generate a project on start.spring.io with Spring Web and run it locally.",
                "hint": "Open http://localhost:8080 — a Whitelabel error page means the app is running."
            },
            {
                "task": "Change the server port to 9090 and run the app again.",
                "hint": "Add server.port=9090 to application.properties."
            }
        ]
    },
    {
        "id": 3,
        "title": "Dependency Injection & IoC",
        "description": "Understand how Spring creates and connects your objects (beans) using Inversion of Control and Dependency Injection.",
        "topics": [
            {
                "id": 1,
                "title": "Inversion of Control (IoC)",
                "description": "Instead of your code creating objects with new, the Spring container creates and manages them. These managed objects are called beans.",
                "example": "// Without Spring\nEmailService email = new EmailService();\n\n// With Spring: the container creates EmailService\n// and gives it to whoever needs it"
            },
            {
                "id": 2,
                "title": "Stereotype Annotations",
                "description": "@Component marks a class as a bean. @Service, @Repository and @Controller are specialized versions that also describe the class's role.",
                "example": "@Component\nclass PdfGenerator { }\n\n@Service\nclass StudentService { }\n\n@Repository\ninterface StudentRepository { }\n\n@RestController\nclass StudentController { }"
            },
            {
                "id": 3,
                "title": "Constructor Injection",
                "description": "The recommended way to inject dependencies. Spring passes the required beans into the constructor. Fields can be final and the class is easy to test.",
                "example": "@Service\npublic class StudentService {\n    private final StudentRepository repo;\n\n    public StudentService(StudentRepository repo) {\n        this.repo = repo;\n    }\n}"
            },
            {
                "id": 4,
                "title": "@Autowired and Field Injection",
                "description": "@Autowired on a field also injects a bean, but it hides dependencies and makes testing harder. Prefer constructor injection.",
                "example": "@Service\npublic class ReportService {\n    @Autowired\n    private StudentRepository repo; // works, but not recommended\n}"
            },
            {
                "id": 5,
                "title": "@Configuration and @Bean",
                "description": "Use @Bean methods in a @Configuration class to create beans from classes you cannot annotate, such as library classes.",
                "example": "@Configuration\npublic class AppConfig {\n    @Bean\n    public RestTemplate restTemplate() {\n        return new RestTemplate();\n    }\n}"
            },
            {
                "id": 6,
                "title": "Bean Scopes",
                "description": "By default a bean is a singleton: one shared instance. prototype creates a new instance every time it is requested.",
                "example": "@Component\n@Scope(\"prototype\")\nclass ShoppingCart { }"
            }
        ],
        "quiz": [
            {
                "question": "What is the recommended way to inject dependencies?",
                "options": [
                    "Field injection",
                    "Constructor injection",
                    "Creating objects with new"
                ],
                "answer": "Constructor injection"
            },
            {
                "question": "What is the default scope of a Spring bean?",
                "options": [
                    "prototype",
                    "singleton",
                    "request"
                ],
                "answer": "singleton"
            },
            {
                "question": "Which annotation is used for the business-logic layer?",
                "options": [
                    "@Repository",
                    "@Service",
                    "@Bean"
                ],
                "answer": "@Service"
            }
        ],
        "practice": [
            {
                "task": "Create a NotificationService interface with Email and Sms implementations and inject one into a controller.",
                "hint": "Use @Primary or @Qualifier to choose which implementation is injected."
            },
            {
                "task": "Rewrite a class that uses @Autowired fields to use constructor injection.",
                "hint": "Make the fields private final and add a constructor."
            }
        ]
    },
    {
        "id": 4,
        "title": "Configuration & Profiles",
        "description": "Configure your app with application.properties or YAML, read values in code and switch settings with profiles.",
        "topics": [
            {
                "id": 1,
                "title": "application.properties",
                "description": "The main configuration file. It sets the port, database connection, logging and your own custom values.",
                "example": "server.port=8080\nspring.datasource.url=jdbc:mysql://localhost:3306/college\nspring.datasource.username=root\nspring.datasource.password=secret\nlogging.level.root=INFO"
            },
            {
                "id": 2,
                "title": "application.yml",
                "description": "YAML is an alternative format that groups related settings with indentation.",
                "example": "server:\n  port: 8080\nspring:\n  datasource:\n    url: jdbc:mysql://localhost:3306/college\n    username: root"
            },
            {
                "id": 3,
                "title": "Reading Values with @Value",
                "description": "@Value injects a single property into a field or constructor parameter. You can give a default after a colon.",
                "example": "@Service\npublic class MailService {\n    @Value(\"${app.mail.from:noreply@example.com}\")\n    private String from;\n}"
            },
            {
                "id": 4,
                "title": "@ConfigurationProperties",
                "description": "Bind a group of related properties to a class. This is cleaner than many @Value fields.",
                "example": "@ConfigurationProperties(prefix = \"app.jwt\")\npublic record JwtProperties(String secret, long expiryMinutes) { }\n\n# application.properties\napp.jwt.secret=change-me\napp.jwt.expiry-minutes=60"
            },
            {
                "id": 5,
                "title": "Profiles",
                "description": "Profiles let you keep separate settings for dev, test and prod in files like application-dev.properties. Activate one with spring.profiles.active.",
                "example": "# application-dev.properties\nspring.datasource.url=jdbc:h2:mem:devdb\n\n# application-prod.properties\nspring.datasource.url=jdbc:mysql://prod-db:3306/college\n\n# choose one\nspring.profiles.active=dev"
            },
            {
                "id": 6,
                "title": "Environment Variables",
                "description": "Never commit real passwords. Read secrets from environment variables instead.",
                "example": "spring.datasource.password=${DB_PASSWORD}\n\n# set it before running\nexport DB_PASSWORD=mySecret"
            }
        ],
        "quiz": [
            {
                "question": "Which annotation reads a single property value?",
                "options": [
                    "@Value",
                    "@Property",
                    "@Config"
                ],
                "answer": "@Value"
            },
            {
                "question": "Which file holds settings for the prod profile?",
                "options": [
                    "prod.properties",
                    "application-prod.properties",
                    "application.prod"
                ],
                "answer": "application-prod.properties"
            }
        ],
        "practice": [
            {
                "task": "Create dev and prod profiles where dev uses an H2 in-memory database and prod uses MySQL.",
                "hint": "Make application-dev.properties and application-prod.properties."
            },
            {
                "task": "Move the database password out of application.properties into an environment variable.",
                "hint": "Use ${DB_PASSWORD} as the value."
            }
        ]
    },
    {
        "id": 5,
        "title": "REST Controllers",
        "description": "Build REST APIs that handle HTTP requests and return JSON.",
        "topics": [
            {
                "id": 1,
                "title": "@RestController",
                "description": "A @RestController handles web requests and returns data (converted to JSON) instead of HTML pages.",
                "example": "@RestController\npublic class HelloController {\n    @GetMapping(\"/hello\")\n    public String hello() {\n        return \"Hello from Spring Boot\";\n    }\n}"
            },
            {
                "id": 2,
                "title": "HTTP Method Mappings",
                "description": "@GetMapping reads, @PostMapping creates, @PutMapping updates, @DeleteMapping deletes. @RequestMapping on the class sets a common base path.",
                "example": "@RestController\n@RequestMapping(\"/api/students\")\npublic class StudentController {\n    @GetMapping            public List<Student> all() { ... }\n    @PostMapping           public Student create(...) { ... }\n    @PutMapping(\"/{id}\")    public Student update(...) { ... }\n    @DeleteMapping(\"/{id}\") public void delete(...) { ... }\n}"
            },
            {
                "id": 3,
                "title": "@PathVariable and @RequestParam",
                "description": "@PathVariable reads a value from the URL path. @RequestParam reads a query parameter.",
                "example": "// GET /api/students/5\n@GetMapping(\"/{id}\")\npublic Student one(@PathVariable Long id) { ... }\n\n// GET /api/students/search?city=Pune\n@GetMapping(\"/search\")\npublic List<Student> byCity(@RequestParam String city) { ... }"
            },
            {
                "id": 4,
                "title": "@RequestBody",
                "description": "@RequestBody converts the JSON in the request body into a Java object.",
                "example": "@PostMapping\npublic Student create(@RequestBody Student student) {\n    return service.save(student);\n}\n\n// Request body\n{ \"name\": \"Asha\", \"marks\": 88 }"
            },
            {
                "id": 5,
                "title": "ResponseEntity and Status Codes",
                "description": "ResponseEntity lets you set the HTTP status and headers. Return 201 for created, 404 for not found, 204 for no content.",
                "example": "@PostMapping\npublic ResponseEntity<Student> create(@RequestBody Student s) {\n    Student saved = service.save(s);\n    return ResponseEntity.status(HttpStatus.CREATED).body(saved);\n}\n\n@GetMapping(\"/{id}\")\npublic ResponseEntity<Student> one(@PathVariable Long id) {\n    return service.find(id)\n        .map(ResponseEntity::ok)\n        .orElse(ResponseEntity.notFound().build());\n}"
            },
            {
                "id": 6,
                "title": "Testing APIs with Postman or curl",
                "description": "Use Postman, Thunder Client or curl to send requests to your API while developing.",
                "example": "curl http://localhost:8080/api/students\n\ncurl -X POST http://localhost:8080/api/students \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"name\":\"Asha\",\"marks\":88}'"
            }
        ],
        "quiz": [
            {
                "question": "Which annotation reads a value from the URL path like /students/5?",
                "options": [
                    "@RequestParam",
                    "@PathVariable",
                    "@RequestBody"
                ],
                "answer": "@PathVariable"
            },
            {
                "question": "Which HTTP status code means a resource was created?",
                "options": [
                    "200",
                    "201",
                    "404"
                ],
                "answer": "201"
            },
            {
                "question": "Which mapping is used to update an existing resource?",
                "options": [
                    "@GetMapping",
                    "@PutMapping",
                    "@PostMapping"
                ],
                "answer": "@PutMapping"
            }
        ],
        "practice": [
            {
                "task": "Build a /api/books API with endpoints to list, get by id, create, update and delete books (store them in a List for now).",
                "hint": "Use @RequestMapping(\"/api/books\") on the class."
            },
            {
                "task": "Return 404 when a book id does not exist.",
                "hint": "ResponseEntity.notFound().build()."
            }
        ]
    },
    {
        "id": 6,
        "title": "Layered Architecture",
        "description": "Organize your app into controller, service and repository layers and use DTOs to shape API data.",
        "topics": [
            {
                "id": 1,
                "title": "The Three Layers",
                "description": "Controller handles HTTP. Service holds business logic. Repository talks to the database. Each layer only calls the one below it.",
                "example": "Client -> Controller -> Service -> Repository -> Database"
            },
            {
                "id": 2,
                "title": "Package Structure",
                "description": "Group classes by layer (or by feature for bigger apps) so the code is easy to navigate.",
                "example": "com.codesaarthi.studentapi\n├── controller/StudentController.java\n├── service/StudentService.java\n├── repository/StudentRepository.java\n├── model/Student.java\n└── dto/StudentDto.java"
            },
            {
                "id": 3,
                "title": "Service Layer",
                "description": "The service contains rules like validation, calculations and calling several repositories. Controllers should stay thin.",
                "example": "@Service\npublic class StudentService {\n    private final StudentRepository repo;\n    public StudentService(StudentRepository repo) { this.repo = repo; }\n\n    public Student enroll(Student s) {\n        if (repo.existsByEmail(s.getEmail())) {\n            throw new IllegalStateException(\"Email already used\");\n        }\n        return repo.save(s);\n    }\n}"
            },
            {
                "id": 4,
                "title": "DTOs (Data Transfer Objects)",
                "description": "A DTO is a simple class or record that defines exactly what the API sends or receives, so you don't expose your database entity directly.",
                "example": "public record StudentResponse(Long id, String name, int marks) { }\n\npublic record CreateStudentRequest(String name, String email) { }"
            },
            {
                "id": 5,
                "title": "Mapping Entities to DTOs",
                "description": "Convert between entities and DTOs in the service or a small mapper class. Libraries like MapStruct can generate this code.",
                "example": "static StudentResponse toResponse(Student s) {\n    return new StudentResponse(s.getId(), s.getName(), s.getMarks());\n}"
            },
            {
                "id": 6,
                "title": "Lombok",
                "description": "Lombok removes boilerplate by generating getters, setters, constructors and builders from annotations.",
                "example": "@Data\n@NoArgsConstructor\n@AllArgsConstructor\n@Builder\npublic class Student {\n    private Long id;\n    private String name;\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which layer should contain business logic?",
                "options": [
                    "Controller",
                    "Service",
                    "Repository"
                ],
                "answer": "Service"
            },
            {
                "question": "Why use DTOs instead of returning entities?",
                "options": [
                    "To control exactly what data the API exposes",
                    "To make the database faster",
                    "Because entities cannot be converted to JSON"
                ],
                "answer": "To control exactly what data the API exposes"
            }
        ],
        "practice": [
            {
                "task": "Refactor your books API into controller, service and repository packages.",
                "hint": "Move logic out of the controller into BookService."
            },
            {
                "task": "Create a BookResponse DTO that hides internal fields like createdBy.",
                "hint": "Use a Java record and a toResponse() method."
            }
        ]
    },
    {
        "id": 7,
        "title": "Spring Data JPA",
        "description": "Save and query data in a relational database with entities and repositories, with almost no SQL.",
        "topics": [
            {
                "id": 1,
                "title": "JPA and Hibernate",
                "description": "JPA is the standard for mapping Java objects to database tables. Hibernate is the implementation Spring Boot uses by default. Spring Data JPA adds ready-made repositories.",
                "example": "Java object (Entity) <-> JPA / Hibernate <-> Table row"
            },
            {
                "id": 2,
                "title": "Entities",
                "description": "@Entity marks a class as a table. @Id marks the primary key and @GeneratedValue lets the database create it.",
                "example": "@Entity\n@Table(name = \"students\")\npublic class Student {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n\n    @Column(nullable = false)\n    private String name;\n\n    private int marks;\n}"
            },
            {
                "id": 3,
                "title": "JpaRepository",
                "description": "Extend JpaRepository to get save, findById, findAll, deleteById, count and paging methods for free.",
                "example": "public interface StudentRepository extends JpaRepository<Student, Long> { }\n\nrepo.save(student);\nrepo.findById(1L);\nrepo.findAll();\nrepo.deleteById(1L);"
            },
            {
                "id": 4,
                "title": "Derived Query Methods",
                "description": "Spring builds the query from the method name, like findByName or findByMarksGreaterThan.",
                "example": "List<Student> findByCity(String city);\nList<Student> findByMarksGreaterThan(int marks);\nOptional<Student> findByEmail(String email);\nboolean existsByEmail(String email);"
            },
            {
                "id": 5,
                "title": "@Query",
                "description": "Write your own JPQL or native SQL query when a method name would be too long or complex.",
                "example": "@Query(\"SELECT s FROM Student s WHERE s.marks BETWEEN :min AND :max\")\nList<Student> inRange(@Param(\"min\") int min, @Param(\"max\") int max);"
            },
            {
                "id": 6,
                "title": "Pagination and Sorting",
                "description": "Pass a Pageable to get one page of results with sorting, instead of loading every row.",
                "example": "Page<Student> page = repo.findAll(\n    PageRequest.of(0, 10, Sort.by(\"marks\").descending())\n);\npage.getContent();\npage.getTotalPages();"
            },
            {
                "id": 7,
                "title": "ddl-auto",
                "description": "spring.jpa.hibernate.ddl-auto controls whether Hibernate creates or updates tables. Use update or create-drop while learning; use none with migrations (Flyway or Liquibase) in production.",
                "example": "spring.jpa.hibernate.ddl-auto=update\nspring.jpa.show-sql=true"
            }
        ],
        "quiz": [
            {
                "question": "Which annotation marks the primary key of an entity?",
                "options": [
                    "@Key",
                    "@Id",
                    "@Primary"
                ],
                "answer": "@Id"
            },
            {
                "question": "What does findByMarksGreaterThan(int marks) do?",
                "options": [
                    "Nothing, it must be implemented manually",
                    "Spring generates a query for students with marks above the value",
                    "It sorts students by marks"
                ],
                "answer": "Spring generates a query for students with marks above the value"
            },
            {
                "question": "Which JPA implementation does Spring Boot use by default?",
                "options": [
                    "Hibernate",
                    "MyBatis",
                    "JDBC Template"
                ],
                "answer": "Hibernate"
            }
        ],
        "practice": [
            {
                "task": "Connect your books API to MySQL using a Book entity and BookRepository.",
                "hint": "Add the MySQL driver and spring.datasource settings."
            },
            {
                "task": "Add an endpoint that returns books by author, sorted by title, 5 per page.",
                "hint": "Page<Book> findByAuthor(String author, Pageable pageable)."
            }
        ]
    },
    {
        "id": 8,
        "title": "Entity Relationships",
        "description": "Model how tables relate with one-to-one, one-to-many, many-to-one and many-to-many mappings.",
        "topics": [
            {
                "id": 1,
                "title": "@ManyToOne",
                "description": "Many rows point to one parent row, for example many students belong to one department. This side holds the foreign key.",
                "example": "@Entity\npublic class Student {\n    @Id @GeneratedValue\n    private Long id;\n\n    @ManyToOne\n    @JoinColumn(name = \"department_id\")\n    private Department department;\n}"
            },
            {
                "id": 2,
                "title": "@OneToMany",
                "description": "The parent side of the same relationship. mappedBy points to the field on the child that owns the foreign key.",
                "example": "@Entity\npublic class Department {\n    @Id @GeneratedValue\n    private Long id;\n\n    @OneToMany(mappedBy = \"department\")\n    private List<Student> students = new ArrayList<>();\n}"
            },
            {
                "id": 3,
                "title": "@OneToOne",
                "description": "Each row links to exactly one row in another table, like a user and their profile.",
                "example": "@Entity\npublic class User {\n    @OneToOne(cascade = CascadeType.ALL)\n    @JoinColumn(name = \"profile_id\")\n    private Profile profile;\n}"
            },
            {
                "id": 4,
                "title": "@ManyToMany",
                "description": "Many rows on each side link to many on the other, using a join table. For example, students and courses.",
                "example": "@ManyToMany\n@JoinTable(\n    name = \"enrollments\",\n    joinColumns = @JoinColumn(name = \"student_id\"),\n    inverseJoinColumns = @JoinColumn(name = \"course_id\")\n)\nprivate Set<Course> courses = new HashSet<>();"
            },
            {
                "id": 5,
                "title": "Fetch Types and N+1 Problem",
                "description": "LAZY loads related data only when used; EAGER loads it immediately. Loading a list and then each item's relation one by one causes many queries (N+1). Use JOIN FETCH to load them together.",
                "example": "@ManyToOne(fetch = FetchType.LAZY)\nprivate Department department;\n\n@Query(\"SELECT s FROM Student s JOIN FETCH s.department\")\nList<Student> findAllWithDepartment();"
            },
            {
                "id": 6,
                "title": "Cascade and Infinite JSON Loops",
                "description": "cascade passes operations like save and delete to related entities. Two-way relationships can loop forever when converted to JSON, so return DTOs or use @JsonIgnore.",
                "example": "@OneToMany(mappedBy = \"department\", cascade = CascadeType.ALL, orphanRemoval = true)\n@JsonIgnore\nprivate List<Student> students;"
            }
        ],
        "quiz": [
            {
                "question": "In a Student-Department relationship, which side usually holds the foreign key?",
                "options": [
                    "The @OneToMany side (Department)",
                    "The @ManyToOne side (Student)",
                    "Neither"
                ],
                "answer": "The @ManyToOne side (Student)"
            },
            {
                "question": "What does a @ManyToMany relationship need in the database?",
                "options": [
                    "A join table",
                    "Two primary keys in one column",
                    "A view"
                ],
                "answer": "A join table"
            },
            {
                "question": "Which fetch type loads related data only when it is accessed?",
                "options": [
                    "EAGER",
                    "LAZY"
                ],
                "answer": "LAZY"
            }
        ],
        "practice": [
            {
                "task": "Model Department and Employee with a one-to-many relationship and an endpoint that lists employees of a department.",
                "hint": "@ManyToOne on Employee, @OneToMany(mappedBy) on Department."
            },
            {
                "task": "Model students enrolling in courses with @ManyToMany.",
                "hint": "Use @JoinTable named enrollments."
            }
        ]
    },
    {
        "id": 9,
        "title": "Validation",
        "description": "Reject bad input early with Bean Validation annotations and @Valid.",
        "topics": [
            {
                "id": 1,
                "title": "Adding the Validation Starter",
                "description": "Validation is not included in the web starter. Add spring-boot-starter-validation.",
                "example": "<dependency>\n    <groupId>org.springframework.boot</groupId>\n    <artifactId>spring-boot-starter-validation</artifactId>\n</dependency>"
            },
            {
                "id": 2,
                "title": "Constraint Annotations",
                "description": "Put rules on DTO fields, such as @NotBlank, @Email, @Size, @Min, @Max and @Pattern.",
                "example": "public record CreateStudentRequest(\n    @NotBlank String name,\n    @Email @NotBlank String email,\n    @Min(0) @Max(100) int marks,\n    @Size(min = 10, max = 10) String phone\n) { }"
            },
            {
                "id": 3,
                "title": "@Valid in Controllers",
                "description": "@Valid before @RequestBody runs the checks. If any fail, Spring returns 400 Bad Request.",
                "example": "@PostMapping\npublic ResponseEntity<StudentResponse> create(\n        @Valid @RequestBody CreateStudentRequest req) {\n    return ResponseEntity.status(201).body(service.create(req));\n}"
            },
            {
                "id": 4,
                "title": "Custom Error Messages",
                "description": "Every constraint accepts a message so the client gets a clear reason.",
                "example": "@NotBlank(message = \"Name is required\")\nString name;\n\n@Min(value = 18, message = \"Age must be at least 18\")\nint age;"
            },
            {
                "id": 5,
                "title": "Returning Field Errors",
                "description": "Catch MethodArgumentNotValidException to send a clean map of field names to error messages.",
                "example": "@ExceptionHandler(MethodArgumentNotValidException.class)\npublic ResponseEntity<Map<String, String>> onInvalid(MethodArgumentNotValidException ex) {\n    Map<String, String> errors = new HashMap<>();\n    ex.getBindingResult().getFieldErrors()\n        .forEach(e -> errors.put(e.getField(), e.getDefaultMessage()));\n    return ResponseEntity.badRequest().body(errors);\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which annotation triggers validation of a request body?",
                "options": [
                    "@Valid",
                    "@Check",
                    "@Validate"
                ],
                "answer": "@Valid"
            },
            {
                "question": "What status code does Spring return when validation fails?",
                "options": [
                    "400 Bad Request",
                    "404 Not Found",
                    "500 Internal Server Error"
                ],
                "answer": "400 Bad Request"
            }
        ],
        "practice": [
            {
                "task": "Validate a registration request: name required, valid email, password at least 8 characters.",
                "hint": "@NotBlank, @Email, @Size(min = 8)."
            },
            {
                "task": "Return validation errors as { \"field\": \"message\" } JSON.",
                "hint": "Handle MethodArgumentNotValidException."
            }
        ]
    },
    {
        "id": 10,
        "title": "Exception Handling",
        "description": "Return consistent, helpful error responses from one central place with @RestControllerAdvice.",
        "topics": [
            {
                "id": 1,
                "title": "Why Global Exception Handling?",
                "description": "Without it, errors return a generic 500 page or stack trace. A global handler turns exceptions into clear JSON with the right status code.",
                "example": "// Bad: 500 with a stack trace\n// Good:\n{ \"status\": 404, \"message\": \"Student 7 not found\" }"
            },
            {
                "id": 2,
                "title": "Custom Exceptions",
                "description": "Create exceptions that describe your app's problems, like ResourceNotFoundException.",
                "example": "public class ResourceNotFoundException extends RuntimeException {\n    public ResourceNotFoundException(String message) {\n        super(message);\n    }\n}\n\nStudent s = repo.findById(id)\n    .orElseThrow(() -> new ResourceNotFoundException(\"Student \" + id + \" not found\"));"
            },
            {
                "id": 3,
                "title": "@RestControllerAdvice and @ExceptionHandler",
                "description": "A @RestControllerAdvice class catches exceptions thrown by any controller. Each @ExceptionHandler method handles one exception type.",
                "example": "@RestControllerAdvice\npublic class GlobalExceptionHandler {\n\n    @ExceptionHandler(ResourceNotFoundException.class)\n    public ResponseEntity<ErrorResponse> notFound(ResourceNotFoundException ex) {\n        return ResponseEntity.status(HttpStatus.NOT_FOUND)\n            .body(new ErrorResponse(404, ex.getMessage()));\n    }\n}"
            },
            {
                "id": 4,
                "title": "A Standard Error Response",
                "description": "Use one error shape for every error so frontend code can handle them the same way.",
                "example": "public record ErrorResponse(\n    int status,\n    String message,\n    LocalDateTime timestamp\n) {\n    public ErrorResponse(int status, String message) {\n        this(status, message, LocalDateTime.now());\n    }\n}"
            },
            {
                "id": 5,
                "title": "Catch-all Handler",
                "description": "Handle unexpected exceptions last, log them, and return a safe message without internal details.",
                "example": "@ExceptionHandler(Exception.class)\npublic ResponseEntity<ErrorResponse> unexpected(Exception ex) {\n    log.error(\"Unexpected error\", ex);\n    return ResponseEntity.internalServerError()\n        .body(new ErrorResponse(500, \"Something went wrong\"));\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which annotation makes a class handle exceptions from all controllers?",
                "options": [
                    "@RestControllerAdvice",
                    "@GlobalHandler",
                    "@ErrorController"
                ],
                "answer": "@RestControllerAdvice"
            },
            {
                "question": "Which status should a 'resource not found' error return?",
                "options": [
                    "400",
                    "404",
                    "500"
                ],
                "answer": "404"
            }
        ],
        "practice": [
            {
                "task": "Throw ResourceNotFoundException for unknown ids and return a 404 JSON error.",
                "hint": "Use orElseThrow in the service and a handler in @RestControllerAdvice."
            },
            {
                "task": "Add a catch-all handler that logs the error and returns a generic 500 message.",
                "hint": "@ExceptionHandler(Exception.class)."
            }
        ]
    },
    {
        "id": 11,
        "title": "Spring Security & JWT",
        "description": "Protect your API with authentication, password hashing, role-based access and JWT tokens.",
        "topics": [
            {
                "id": 1,
                "title": "Adding Spring Security",
                "description": "Adding the security starter locks every endpoint by default and generates a temporary password in the logs.",
                "example": "<dependency>\n    <groupId>org.springframework.boot</groupId>\n    <artifactId>spring-boot-starter-security</artifactId>\n</dependency>"
            },
            {
                "id": 2,
                "title": "Authentication vs Authorization",
                "description": "Authentication checks who you are (login). Authorization checks what you are allowed to do (roles and permissions).",
                "example": "Authentication -> \"You are Asha\"\nAuthorization  -> \"Asha is an ADMIN, so she can delete students\""
            },
            {
                "id": 3,
                "title": "SecurityFilterChain",
                "description": "Configure which URLs are public and which need login by defining a SecurityFilterChain bean.",
                "example": "@Bean\nSecurityFilterChain security(HttpSecurity http) throws Exception {\n    http\n        .csrf(csrf -> csrf.disable())\n        .authorizeHttpRequests(auth -> auth\n            .requestMatchers(\"/api/auth/**\").permitAll()\n            .requestMatchers(HttpMethod.DELETE, \"/api/**\").hasRole(\"ADMIN\")\n            .anyRequest().authenticated())\n        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS));\n    return http.build();\n}"
            },
            {
                "id": 4,
                "title": "Password Hashing",
                "description": "Never store plain passwords. Hash them with BCrypt before saving and compare hashes on login.",
                "example": "@Bean\nPasswordEncoder passwordEncoder() {\n    return new BCryptPasswordEncoder();\n}\n\nuser.setPassword(passwordEncoder.encode(rawPassword));"
            },
            {
                "id": 5,
                "title": "UserDetailsService",
                "description": "Tell Spring Security how to load a user from your database by implementing UserDetailsService.",
                "example": "@Service\npublic class AppUserDetailsService implements UserDetailsService {\n    private final UserRepository repo;\n    public AppUserDetailsService(UserRepository repo) { this.repo = repo; }\n\n    public UserDetails loadUserByUsername(String email) {\n        return repo.findByEmail(email)\n            .orElseThrow(() -> new UsernameNotFoundException(email));\n    }\n}"
            },
            {
                "id": 6,
                "title": "JWT Authentication",
                "description": "After login the server returns a signed JWT. The client sends it in the Authorization header on every request, and a filter checks it. No server session is needed.",
                "example": "1. POST /api/auth/login  { email, password }\n2. Server returns        { \"token\": \"eyJhbGciOi...\" }\n3. Client sends          Authorization: Bearer eyJhbGciOi...\n4. JWT filter validates the token and sets the logged-in user"
            }
        ],
        "quiz": [
            {
                "question": "Which checks what a logged-in user is allowed to do?",
                "options": [
                    "Authentication",
                    "Authorization",
                    "Encryption"
                ],
                "answer": "Authorization"
            },
            {
                "question": "Which encoder is commonly used to hash passwords in Spring Security?",
                "options": [
                    "Base64Encoder",
                    "BCryptPasswordEncoder",
                    "MD5Encoder"
                ],
                "answer": "BCryptPasswordEncoder"
            },
            {
                "question": "Where does the client usually send a JWT?",
                "options": [
                    "In the URL",
                    "In the Authorization header as Bearer <token>",
                    "In the request body of every call"
                ],
                "answer": "In the Authorization header as Bearer <token>"
            }
        ],
        "practice": [
            {
                "task": "Add register and login endpoints that store BCrypt-hashed passwords.",
                "hint": "Permit /api/auth/** and protect everything else."
            },
            {
                "task": "Allow only ADMIN users to delete records.",
                "hint": ".requestMatchers(HttpMethod.DELETE, \"/api/**\").hasRole(\"ADMIN\")."
            }
        ]
    },
    {
        "id": 12,
        "title": "Testing",
        "description": "Test services and controllers with JUnit 5, Mockito and Spring Boot's test support.",
        "topics": [
            {
                "id": 1,
                "title": "spring-boot-starter-test",
                "description": "Included in every new project. It brings JUnit 5, Mockito, AssertJ and Spring's testing tools.",
                "example": "<dependency>\n    <groupId>org.springframework.boot</groupId>\n    <artifactId>spring-boot-starter-test</artifactId>\n    <scope>test</scope>\n</dependency>"
            },
            {
                "id": 2,
                "title": "Unit Testing with JUnit 5",
                "description": "A unit test checks one class in isolation. Use @Test and assertions.",
                "example": "class GradeCalculatorTest {\n    @Test\n    void returnsAForHighMarks() {\n        assertEquals(\"A\", GradeCalculator.grade(92));\n    }\n}"
            },
            {
                "id": 3,
                "title": "Mocking with Mockito",
                "description": "Mock dependencies like repositories so you test only the service logic, without a database.",
                "example": "@ExtendWith(MockitoExtension.class)\nclass StudentServiceTest {\n    @Mock StudentRepository repo;\n    @InjectMocks StudentService service;\n\n    @Test\n    void rejectsDuplicateEmail() {\n        when(repo.existsByEmail(\"a@x.com\")).thenReturn(true);\n        assertThrows(IllegalStateException.class,\n            () -> service.enroll(new Student(\"Asha\", \"a@x.com\")));\n    }\n}"
            },
            {
                "id": 4,
                "title": "@WebMvcTest and MockMvc",
                "description": "@WebMvcTest loads only the web layer. MockMvc sends fake HTTP requests and checks the response.",
                "example": "@WebMvcTest(StudentController.class)\nclass StudentControllerTest {\n    @Autowired MockMvc mvc;\n    @MockitoBean StudentService service;\n\n    @Test\n    void returns404ForUnknownStudent() throws Exception {\n        when(service.find(9L)).thenReturn(Optional.empty());\n        mvc.perform(get(\"/api/students/9\"))\n           .andExpect(status().isNotFound());\n    }\n}"
            },
            {
                "id": 5,
                "title": "@DataJpaTest",
                "description": "@DataJpaTest starts only JPA with an in-memory database to test repositories and queries.",
                "example": "@DataJpaTest\nclass StudentRepositoryTest {\n    @Autowired StudentRepository repo;\n\n    @Test\n    void findsByCity() {\n        repo.save(new Student(\"Asha\", \"Pune\"));\n        assertEquals(1, repo.findByCity(\"Pune\").size());\n    }\n}"
            },
            {
                "id": 6,
                "title": "@SpringBootTest",
                "description": "@SpringBootTest starts the whole application for integration tests. It is slower, so use it for a few end-to-end checks.",
                "example": "@SpringBootTest\nclass StudentapiApplicationTests {\n    @Test\n    void contextLoads() { }\n}"
            }
        ],
        "quiz": [
            {
                "question": "Which annotation loads only the web layer for controller tests?",
                "options": [
                    "@SpringBootTest",
                    "@WebMvcTest",
                    "@DataJpaTest"
                ],
                "answer": "@WebMvcTest"
            },
            {
                "question": "Why mock a repository in a service test?",
                "options": [
                    "To test the service logic without a real database",
                    "To make the database faster",
                    "Because repositories cannot be tested"
                ],
                "answer": "To test the service logic without a real database"
            }
        ],
        "practice": [
            {
                "task": "Write unit tests for your service covering the success case and one error case.",
                "hint": "Use @Mock for the repository and assertThrows for the error."
            },
            {
                "task": "Write a MockMvc test that checks POST with invalid data returns 400.",
                "hint": "mvc.perform(post(...).contentType(APPLICATION_JSON).content(json))."
            }
        ]
    },
    {
        "id": 13,
        "title": "Connecting a React Frontend",
        "description": "Call your Spring Boot API from a React app: CORS, fetching data, sending JSON and passing JWT tokens.",
        "topics": [
            {
                "id": 1,
                "title": "CORS",
                "description": "Browsers block requests from one origin (http://localhost:3000) to another (http://localhost:8080) unless the server allows it. Configure CORS in Spring Boot.",
                "example": "@Configuration\npublic class CorsConfig implements WebMvcConfigurer {\n    @Override\n    public void addCorsMappings(CorsRegistry registry) {\n        registry.addMapping(\"/api/**\")\n            .allowedOrigins(\"http://localhost:3000\")\n            .allowedMethods(\"GET\", \"POST\", \"PUT\", \"DELETE\");\n    }\n}"
            },
            {
                "id": 2,
                "title": "Fetching Data in React",
                "description": "Use fetch (or axios) inside useEffect to load data when a component mounts.",
                "example": "useEffect(() => {\n  fetch(\"http://localhost:8080/api/students\")\n    .then(res => res.json())\n    .then(data => setStudents(data));\n}, []);"
            },
            {
                "id": 3,
                "title": "Sending JSON from React",
                "description": "Send POST and PUT requests with a JSON body and the Content-Type header.",
                "example": "await fetch(\"http://localhost:8080/api/students\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ name: \"Asha\", marks: 88 })\n});"
            },
            {
                "id": 4,
                "title": "Sending the JWT",
                "description": "After login, store the token and add it to the Authorization header of protected requests.",
                "example": "const token = localStorage.getItem(\"token\");\n\nfetch(\"http://localhost:8080/api/students\", {\n  headers: { Authorization: `Bearer ${token}` }\n});"
            },
            {
                "id": 5,
                "title": "Handling API Errors",
                "description": "fetch does not throw on 4xx or 5xx, so check res.ok and show the server's error message.",
                "example": "const res = await fetch(url, options);\nif (!res.ok) {\n  const err = await res.json();\n  throw new Error(err.message || \"Request failed\");\n}"
            },
            {
                "id": 6,
                "title": "API Base URL per Environment",
                "description": "Keep the backend URL in an environment variable so dev and production can use different servers.",
                "example": "// .env\nREACT_APP_API_URL=http://localhost:8080\n\nfetch(`${process.env.REACT_APP_API_URL}/api/students`);"
            }
        ],
        "quiz": [
            {
                "question": "Why does the browser block requests from localhost:3000 to localhost:8080 by default?",
                "options": [
                    "Because of CORS (different origins)",
                    "Because port 8080 is closed",
                    "Because React cannot send requests"
                ],
                "answer": "Because of CORS (different origins)"
            },
            {
                "question": "Does fetch throw an error for a 404 response?",
                "options": [
                    "Yes",
                    "No, you must check res.ok"
                ],
                "answer": "No, you must check res.ok"
            }
        ],
        "practice": [
            {
                "task": "Build a React page that lists students from your API and has a form to add one.",
                "hint": "fetch in useEffect for the list, POST on form submit, then reload the list."
            },
            {
                "task": "Add login to the React app and send the JWT with every protected request.",
                "hint": "Save the token in state or localStorage after login."
            }
        ]
    },
    {
        "id": 14,
        "title": "Deployment",
        "description": "Prepare your app for production with Actuator, logging, a runnable jar, Docker and environment-based configuration.",
        "topics": [
            {
                "id": 1,
                "title": "Building a Jar",
                "description": "Spring Boot packages the app and its server into one runnable jar.",
                "example": "./mvnw clean package -DskipTests\njava -jar target/studentapi-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod"
            },
            {
                "id": 2,
                "title": "Spring Boot Actuator",
                "description": "Actuator adds endpoints for health checks and metrics, used by servers and monitoring tools.",
                "example": "<dependency>\n    <groupId>org.springframework.boot</groupId>\n    <artifactId>spring-boot-starter-actuator</artifactId>\n</dependency>\n\nmanagement.endpoints.web.exposure.include=health,info\n\n// GET /actuator/health -> { \"status\": \"UP\" }"
            },
            {
                "id": 3,
                "title": "Logging",
                "description": "Spring Boot uses SLF4J with Logback. Log important events at the right level instead of using System.out.",
                "example": "private static final Logger log = LoggerFactory.getLogger(StudentService.class);\n\nlog.info(\"Enrolled student {}\", student.getId());\nlog.warn(\"Low marks for {}\", student.getName());\nlog.error(\"Payment failed\", ex);"
            },
            {
                "id": 4,
                "title": "Dockerizing the App",
                "description": "A Dockerfile packages the jar with a Java runtime so it runs the same everywhere.",
                "example": "FROM eclipse-temurin:21-jre\nWORKDIR /app\nCOPY target/studentapi-0.0.1-SNAPSHOT.jar app.jar\nEXPOSE 8080\nENTRYPOINT [\"java\", \"-jar\", \"app.jar\"]\n\n// docker build -t studentapi .\n// docker run -p 8080:8080 -e DB_PASSWORD=secret studentapi"
            },
            {
                "id": 5,
                "title": "Docker Compose with a Database",
                "description": "docker-compose runs the app and its database together with one command.",
                "example": "services:\n  db:\n    image: mysql:8\n    environment:\n      MYSQL_DATABASE: college\n      MYSQL_ROOT_PASSWORD: secret\n  api:\n    build: .\n    ports:\n      - \"8080:8080\"\n    environment:\n      SPRING_DATASOURCE_URL: jdbc:mysql://db:3306/college\n      SPRING_DATASOURCE_PASSWORD: secret\n    depends_on:\n      - db"
            },
            {
                "id": 6,
                "title": "Production Checklist",
                "description": "Before going live: use the prod profile, keep secrets in environment variables, set ddl-auto to none with migrations, enable HTTPS, restrict CORS to your real domain, and expose only safe Actuator endpoints.",
                "example": "spring.profiles.active=prod\nspring.jpa.hibernate.ddl-auto=none\nspring.datasource.password=${DB_PASSWORD}\nmanagement.endpoints.web.exposure.include=health"
            }
        ],
        "quiz": [
            {
                "question": "Which Actuator endpoint shows whether the app is running?",
                "options": [
                    "/actuator/health",
                    "/actuator/status",
                    "/health-check"
                ],
                "answer": "/actuator/health"
            },
            {
                "question": "Where should production database passwords be kept?",
                "options": [
                    "In application.properties committed to Git",
                    "In environment variables or a secrets manager",
                    "In the React app"
                ],
                "answer": "In environment variables or a secrets manager"
            },
            {
                "question": "What does Docker Compose help you do?",
                "options": [
                    "Run several containers, like the app and its database, together",
                    "Compile Java code",
                    "Write SQL queries"
                ],
                "answer": "Run several containers, like the app and its database, together"
            }
        ],
        "practice": [
            {
                "task": "Package your API as a jar and run it with the prod profile.",
                "hint": "java -jar app.jar --spring.profiles.active=prod."
            },
            {
                "task": "Write a docker-compose.yml that runs your API with MySQL.",
                "hint": "Use the service name db as the database host in the JDBC URL."
            }
        ]
    }
]
