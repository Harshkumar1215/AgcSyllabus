/**
 * AGC Syllabus Hub Data Source
 * I. K. Gujral Punjab Technical University (IKGPTU / AGC)
 * Master of Computer Applications (MCA Batch 2025 Onwards & Batch 2021 Onwards) & Undergraduate Courses
 */

const SYLLABUS_DATA = {
  university: "I. K. Gujral Punjab Technical University Jalandhar",
  college: "Amritsar Group of Colleges (AGC Syllabus Hub)",
  courses: [
    {
      id: "mca-2025",
      name: "MCA (Master of Computer Applications)",
      shortName: "MCA",
      batch: "Batch 2025 Onwards (Latest Annexure-III Scheme)",
      duration: "2 Years (4 Semesters)",
      eligibility: "Passed any Graduation degree (B.E./B.Tech./B.Sc./B.Com./B.A./B.Voc./BCA) preferably with Mathematics at 10+2 or Graduation level. Min 50% marks (45% reserved). Non-math background students take PGCA-B3 Mathematics Bridge Course.",
      programOutcomes: [
        "Computational Knowledge: Apply computing fundamentals & mathematical models.",
        "Problem Analysis: Formulate and solve complex computing problems.",
        "Design/Development: Evaluate systems & components meeting specified societal needs.",
        "Modern Tool Usage: Select & apply modern computing techniques and software tools.",
        "Professional Ethics: Commit to cyber regulations and professional ethics.",
        "Life-long Learning: Engage in continuous independent professional development."
      ],
      semesters: [
        {
          sem: 1,
          title: "Semester 1",
          totalCredits: 24,
          totalMarks: 750,
          subjects: [
            {
              code: "PGCA-B1",
              name: "Computer Programming using C",
              type: "Bridge Course",
              category: "Theory",
              credits: 2,
              hours: 22,
              internalMarks: 50,
              externalMarks: 0,
              totalMarks: 50,
              isBridge: true,
              outcomes: [
                "Understand logic building used in Programming.",
                "Write algorithms for real life problem solving.",
                "Convert algorithms into executable C programs."
              ],
              units: [
                {
                  unitNumber: "Unit I",
                  title: "Logic Development & C Fundamentals",
                  hours: 6,
                  topics: [
                    "Data Representation, Flowcharts, Problem Analysis, Decision Trees/Tables",
                    "Pseudocode and Algorithm Design Principles",
                    "Character Set, Identifiers, Keywords, Data Types, Constants, Variables",
                    "Expressions, Statements, Symbolic Constants",
                    "Arithmetic, Unary, Relational, Logical, Assignment & Conditional Operators",
                    "C Library Functions & Preprocessor Directives"
                  ]
                },
                {
                  unitNumber: "Unit II",
                  title: "Input/Output & Control Flow",
                  hours: 8,
                  topics: [
                    "Formatted (printf/scanf) & Unformatted I/O (getchar/putchar, gets/puts)",
                    "Decision Making: Simple if, if-else, nested if, switch statement",
                    "Looping Constructs: while loop, do-while loop, for loop, nested loops",
                    "Jumping Statements: break, continue, goto"
                  ]
                },
                {
                  unitNumber: "Unit III",
                  title: "Arrays, Strings, Functions & OOP Intro",
                  hours: 8,
                  topics: [
                    "Arrays: Defining, processing, passing arrays to functions, 2D/multidimensional arrays",
                    "Strings: Declaration, string handling functions (strlen, strcpy, strcat, strcmp), manipulation",
                    "Storage Classes: Automatic, External, Static, Register variables",
                    "Functions: Definition, Function Prototypes, Call by Value vs Call by Reference, Recursion",
                    "Objects and Classes: Introduction to Object Oriented Concepts, Features of OOP"
                  ]
                }
              ],
              textbooks: [
                "Programming in ANSI C, E. Balagurusamy, Fourth Edition, Tata McGraw Hill.",
                "Programming in C, Third Edition, Stephen G Kochan, Pearson.",
                "The C Programming Language, Kernighan & Richie, Second Edition, PHI Publication."
              ],
              quizzes: [
                { question: "Which symbol represents a decision in a flowchart?", options: ["Oval", "Rectangle", "Diamond", "Parallelogram"], answer: 2 },
                { question: "What is the return type of main() by default in C?", options: ["void", "int", "float", "char"], answer: 1 },
                { question: "Which operator is used for modulo operation in C?", options: ["/", "%", "&", "#"], answer: 1 }
              ]
            },
            {
              code: "PGCA-B2",
              name: "Computer Science Essentials",
              type: "Bridge Course",
              category: "Theory",
              credits: 2,
              hours: 22,
              internalMarks: 50,
              externalMarks: 0,
              totalMarks: 50,
              isBridge: true,
              outcomes: [
                "Understand input and output devices of computer systems.",
                "Learn basic concepts of Operating Systems and Database Systems.",
                "Master Word processing, Spreadsheet and Presentation graphics software."
              ],
              units: [
                {
                  unitNumber: "Unit I",
                  title: "Human Computer Interface & Memory",
                  hours: 7,
                  topics: [
                    "Hardware & Software Concepts, Data vs Information",
                    "Input/Output Devices: Keyboard, Mouse, Joystick, Scanner, OCR, OMR, Barcode Reader, Web Camera, Monitor, Printer, Plotter",
                    "Memory Architecture: Primary (RAM, ROM), Secondary, Cache Memory, Hard Disks, Optical Disks",
                    "Data Representation: Bit, Byte, Binary, Octal, Decimal, Hexadecimal, Binary Arithmetic (Addition/Subtraction/Multiplication)"
                  ]
                },
                {
                  unitNumber: "Unit II",
                  title: "Office Automation Tools",
                  hours: 7,
                  topics: [
                    "Word Processing: Editing, Formatting, Table handling, Page setup, Spell-checking, Macros, Mail-Merge, Equation Editors",
                    "Spreadsheet: Worksheets, Data types, Cell references, Formulas, Sorting, Filtering, Functions, Charts & Graphs",
                    "Presentation Software: Templates, Views, Slide Animations, Transitions, Special Effects, Slide Shows"
                  ]
                },
                {
                  unitNumber: "Unit III",
                  title: "DBMS, OS & Networking Fundamentals",
                  hours: 8,
                  topics: [
                    "DBMS Basics: Introduction, 3-Level Architecture, DBMS Components",
                    "Operating System Fundamentals: Functions of OS, Resource Manager, Kernel vs Shell, Evolution & Types",
                    "Data Communications: Analog vs Digital, Transmission Modes (Simplex, Half/Full Duplex), Modem",
                    "Computer Networks: LAN, MAN, WAN, Topologies (Star, Bus, Ring, Mesh)"
                  ]
                }
              ],
              textbooks: [
                "Fundamentals of Computers, V. Rajaraman, N. Adabala, PHI.",
                "Computer Fundamentals & C Programming, Reema Thareja, Oxford University Press.",
                "Introduction to Information Technology, ITL Education Solutions, Pearson."
              ],
              quizzes: [
                { question: "Which memory layer is the fastest in computer architecture?", options: ["RAM", "Cache Memory", "Hard Disk", "ROM"], answer: 1 },
                { question: "What topology connects all devices to a central hub?", options: ["Ring", "Bus", "Star", "Mesh"], answer: 2 }
              ]
            },
            {
              code: "PGCA-B3",
              name: "Mathematics (Bridge Course 2025)",
              type: "Bridge Course",
              category: "Theory",
              credits: 2,
              hours: 22,
              internalMarks: 50,
              externalMarks: 0,
              totalMarks: 50,
              isBridge: true,
              outcomes: [
                "Basic understanding of fundamental mathematical concepts (Sets, Logic, Matrices, Progressions).",
                "Enable students to use mathematical models and techniques for Computer Science.",
                "Provide succinct abstractions for algorithm analysis."
              ],
              units: [
                {
                  unitNumber: "Unit I",
                  title: "Sets & Operations",
                  hours: 6,
                  topics: [
                    "Sets Introduction, Objectives, Representation (Roster Method, Set Builder Method)",
                    "Types of Sets: Null Set, Singleton, Finite, Infinite, Equal, Equivalent, Disjoint, Subset, Power Set, Universal Set",
                    "Operations on Sets: Union, Intersection, Difference, Symmetric Difference, Complement of a Set"
                  ]
                },
                {
                  unitNumber: "Unit II",
                  title: "Mathematical Logic",
                  hours: 6,
                  topics: [
                    "Logic Statements, Connectives, Basic Logic Operations (Conjunction, Disjunction, Negation)",
                    "Logical Equivalence & Equivalent Statements",
                    "Tautologies and Contradictions"
                  ]
                },
                {
                  unitNumber: "Unit III",
                  title: "Matrices & Matrix Algebra",
                  hours: 6,
                  topics: [
                    "Matrices Introduction, Types (Row, Column, Rectangular, Square, Diagonal, Scalar, Identity, Null, Equal Matrices)",
                    "Matrix Operations: Scalar Multiplication, Addition, Subtraction, Matrix Multiplication",
                    "Transpose of a Matrix and Properties"
                  ]
                },
                {
                  unitNumber: "Unit IV",
                  title: "Progressions",
                  hours: 4,
                  topics: [
                    "Progressions Introduction",
                    "Arithmetic Progression (AP)",
                    "Sum of Finite Number of Quantities in AP"
                  ]
                }
              ],
              textbooks: [
                "Discrete Mathematics and Its Applications, Kenneth H. Rosen, McGraw Hill, 6th Edition.",
                "Discrete Mathematical Structures, Kolman B., Busby R., Ross S., Pearson Education.",
                "Matrices, Vasishtha A.R. and Vasishtha A.K., Krishna Prakashan, 2022."
              ],
              quizzes: [
                { question: "What is a set with no elements called?", options: ["Singleton Set", "Null Set / Empty Set", "Universal Set", "Power Set"], answer: 1 },
                { question: "A statement that is always true under every truth valuation is called a:", options: ["Contradiction", "Tautology", "Predicate", "Fallacy"], answer: 1 }
              ]
            },
            {
              code: "PGCA1917",
              name: "Discrete Structures & Optimization",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              outcomes: [
                "Apply operations of sets and principle of inclusion-exclusion.",
                "Apply rules of inference, symbolic logic, Boolean algebra & Rings.",
                "Solve counting problems, permutations, combinations, recurrence relations.",
                "Understand group theory, monoids, dihedral groups & graph theory."
              ],
              units: [
                {
                  unitNumber: "Part A",
                  title: "Sets, Relations, Functions & Boolean Rings",
                  hours: 24,
                  topics: [
                    "Sets & Relations: Ordered pairs, proofs of identities, operations on relations, Hashing functions, Equivalence & Posets",
                    "Rings & Boolean Algebra: Subrings, Morphisms, Euclidean domains, Boolean Rings, Applications (Logic Gates, K-Maps)",
                    "Combinatorial Mathematics: Counting principles, Inclusion-Exclusion, Recurrence relations, Generating functions, Pigeonhole Principle"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Groups, Monoids & Graph Theory",
                  hours: 20,
                  topics: [
                    "Monoids & Groups: Semigroups, Monoids, Subgroups, Cosets, Normal Subgroups, Dihedral Groups",
                    "Graph Theory: Directed & Undirected Graphs, Eulerian/Hamiltonian Cycles, Trees, Chromatic Number, Graph Coloring, Isomorphism"
                  ]
                }
              ],
              textbooks: [
                "Discrete Mathematics (Schaum series), Lipschutz, McGraw Hill.",
                "Applied Discrete Structures for Computer Science, Alan Doerr and Kenneth Levasseur."
              ]
            },
            {
              code: "PGCA1951",
              name: "Programming in Python",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Python Syntax, Data Types & Control Structures",
                  hours: 22,
                  topics: [
                    "Python Fundamentals: Features, Installation, Interactive Help, Differences from other languages",
                    "Variables & I/O: Identifiers, Indentation, Multiple Assignment, Input/Output, Operators & Precedence",
                    "Control Structures & Native Data Types: Loops, Decision Making, Numbers, Lists, Tuples, Sets, Dictionaries, String methods"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Functions, Modules, Exception Handling & OOP",
                  hours: 22,
                  topics: [
                    "Python Functions: User-defined, Built-in, Lambda, Scope, Lifetime, Recursion",
                    "Modules & Packages: Module creation, Importing, Path searching, Standard library",
                    "Exception Handling & Files: Try-Except, Custom Exceptions, File read/write/seek/tell methods",
                    "Object Oriented Programming: Classes, Objects, Attributes, Constructors, Garbage Collection"
                  ]
                }
              ],
              textbooks: [
                "Programming in Python, Pooja Sharma, BPB Publications, 2017.",
                "Core Python Programming, R. Nageswara Rao, Dreamtech."
              ]
            },
            {
              code: "PGCA1952",
              name: "Advanced Data Structures",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Complexity, Hashing & Advanced Trees",
                  hours: 22,
                  topics: [
                    "Introduction & Analysis: Time/Space Complexity, Amortized & Probabilistic Analysis",
                    "Sorting Algorithms: Quick Sort, Heap Sort, Counting Sort, Bucket Sort, Multi-way Merge",
                    "Hashing & Trees: Open Addressing, Perfect Hashing, AVL Trees, Red-Black Trees, Splay Trees, B-Trees, Fibonacci Heaps"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Graphs & String Matching",
                  hours: 22,
                  topics: [
                    "Graph Algorithms: Representations, MST (Prim/Kruskal), Shortest Paths (Dijkstra, Bellman-Ford), Max Flow",
                    "String Matching: Brute Force, Rabin-Karp, KMP Algorithm, Boyer-Moore Algorithm"
                  ]
                }
              ],
              textbooks: [
                "Introduction to Algorithms, Thomas H. Cormen, Prentice Hall of India.",
                "Algorithm Design, Kleinberg & Tardos, Pearson."
              ]
            },
            {
              code: "PGCA1953",
              name: "Advanced Database Management System",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "RDBMS Architecture, Normalization & Concurrency",
                  hours: 22,
                  topics: [
                    "DBMS Architecture: Data Independence, Data Models, ER Diagrams & Symbols",
                    "Normalization & Relational Algebra: 1NF to 5NF, Functional Dependencies, Relational Algebra & Query Optimization",
                    "Transactions & Recovery: ACID, Concurrency Control (2PL, Timestamping), Recovery Management & DBA duties"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Parallel, Distributed, Spatial & NoSQL Databases",
                  hours: 22,
                  topics: [
                    "Parallel & Distributed Databases: I/O Parallelism, 2-Phase Commit Protocol, Distributed Querying",
                    "Multidimensional & Temporal/Spatial Databases: OLAP, Temporal Hierarchies, R-Trees for Spatial Data",
                    "NoSQL & XML Databases: NoSQL types, XML DTD/Schema, XPath"
                  ]
                }
              ],
              textbooks: [
                "Database System Concepts, Silberschatz, Korth, Sudarshan, McGraw-Hill.",
                "An Introduction to Database Systems, Bipin C. Desai, Galgotia."
              ]
            },
            {
              code: "PGCA1905",
              name: "Technical Communication",
              type: "AECC Theory",
              category: "Theory",
              credits: 3,
              hours: 33,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Communication Principles & Technical Writing",
                  hours: 16,
                  topics: [
                    "Communication Models: Shannon-Weaver Model, 7 Cs of Effective Communication, Non-verbal Communication",
                    "Basic Technical Writing: Paragraphs, Precis, Memos, E-Mails Etiquette, Circulars, Newsletters, Notices"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Advanced Research Writing & Verbal Skills",
                  hours: 17,
                  topics: [
                    "Career Writing: Resumes, Proposals, Research Papers, Dissertations, Technical Reports, Indexes & Bibliography",
                    "Verbal Skills & Tools: Presentations, Group Discussions, Interviews, MS-Word, Adobe FrameMaker, RoboHelp"
                  ]
                }
              ],
              textbooks: [
                "The Written Word, Vandana R. Singh, Oxford University Press.",
                "Business Communication, K.K. Ramchandran, Macmillan."
              ]
            },
            {
              code: "PGCA1954",
              name: "Data Structures using Python Lab",
              type: "Core Lab",
              category: "Practical",
              credits: 2,
              hours: 4,
              internalMarks: 70,
              externalMarks: 30,
              totalMarks: 100,
              labExperiments: [
                "Python array creation, indexing, reversing, element appending & removal.",
                "Binary Search and Linear Search implementation in Python.",
                "Bubble Sort, Selection Sort, Insertion Sort, and Quick Sort algorithms.",
                "Singly Linked List, Circular Linked List operations.",
                "Stack and Queue implementation using Python lists.",
                "Balanced Binary Search Tree (BST), Traversals (Pre/In/Post order), Node counting.",
                "Graph Traversals: Depth First Search (DFS) & Breadth First Search (BFS).",
                "Red-Black Trees & AVL Tree implementation."
              ]
            },
            {
              code: "PGCA1955",
              name: "Advanced Database Management System Lab",
              type: "Core Lab",
              category: "Practical",
              credits: 2,
              hours: 4,
              internalMarks: 70,
              externalMarks: 30,
              totalMarks: 100,
              labExperiments: [
                "Database design using E-R model and Normalization for real systems.",
                "DDL Commands (CREATE, ALTER, DROP, TRUNCATE).",
                "DML & DCL Commands (INSERT, UPDATE, DELETE, GRANT, REVOKE).",
                "SQL Built-in functions, Nested Subqueries, and Complex Joins.",
                "Integrity Constraints (PK, FK, Check, Unique, Not Null).",
                "PL/SQL Programming: Implicit/Explicit Cursors, Stored Procedures, Functions, Triggers.",
                "DBA Management: User creation, Role assignments, Privileges, Data Import/Export."
              ]
            },
            {
              code: "PGCA1908",
              name: "Technical Communication Lab",
              type: "AECC Lab",
              category: "Practical",
              credits: 1,
              hours: 2,
              internalMarks: 30,
              externalMarks: 20,
              totalMarks: 50,
              labExperiments: [
                "Listening Comprehension exercises in Language Lab.",
                "Self-Introduction & Professional Elevator Pitch.",
                "Mock Group Discussion rounds on current technical themes.",
                "Workplace Communication & Role Play scenarios.",
                "Formal PowerPoint Presentations & Mock Job Interviews."
              ]
            }
          ]
        },
        {
          sem: 2,
          title: "Semester 2",
          totalCredits: 26,
          totalMarks: 800,
          subjects: [
            {
              code: "PGCA1909",
              name: "Web Technologies",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Internet Basics, HTML5 & CSS Styling",
                  hours: 24,
                  topics: [
                    "Internet Basics: TCP/IP, Client/Server Architecture, IP Addressing, Web Browsers",
                    "HTML Fundamentals: Tags, Document Structure, Paragraphs, Line Breaks, Color Coding",
                    "Lists, Graphics & Tables: Ordered/Unordered Lists, Images, Table Headers, Colspan & Rowspan"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "HTML Forms, Frames & JavaScript",
                  hours: 20,
                  topics: [
                    "Links & Frames: Hyperlinks, Target Frames, Image Maps, Cascading Style Sheets",
                    "JavaScript Basics: Client-side Scripting, User Input, Built-in Objects (String, Math, Date)",
                    "Form Elements: Text, Password, Checkbox, Radio, Dropdowns, Action & Method Attributes"
                  ]
                }
              ],
              textbooks: [
                "Internet for Everyone, Alexis Leon, Leon Techworld.",
                "Fundamentals of Internet and WWW, Greenlaw & Heppe, Tata McGraw-Hill."
              ]
            },
            {
              code: "PGCA1920",
              name: "Design & Analysis of Algorithms",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Asymptotic Analysis, Paradigms & Backtracking",
                  hours: 24,
                  topics: [
                    "Complexity Analysis: Asymptotic Notation, Orders of Growth, Recurrence Analysis",
                    "Algorithm Design Paradigms: Divide & Conquer, Greedy, Dynamic Programming",
                    "Backtracking & Branch-and-Bound: N-Queens, Hamiltonian Circuit, Subset Sum, 0/1 Knapsack, TSP"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Sorting, Graph Algorithms & Complexity Classes",
                  hours: 20,
                  topics: [
                    "Sorting & Searching: Binary Search, Merge Sort, Quick Sort, Heap Sort, Lower Bounds",
                    "Graph Algorithms & NP-Completeness: BFS, DFS, Dijkstra Algorithm, Classes P, NP, NP-Hard & NP-Complete"
                  ]
                }
              ],
              textbooks: [
                "Computer Algorithms, Ellis Horowitz, Sartaj Sahni, Galgotia.",
                "Introduction to Algorithms, Cormen, Leiserson, Rivest, Stein, PHI."
              ]
            },
            {
              code: "PGCA1918",
              name: "Advanced Java",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Servlets, JSP & Struts",
                  hours: 22,
                  topics: [
                    "Servlets: Servlet Life Cycle, API, Parameters, Cookies, Sessions",
                    "JSP: Architecture, Directives, Scripting, Custom Tags, Implicit Objects",
                    "Struts Framework: MVC Architecture, Struts Deployment & Database Connectivity"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Hibernate, EJB & RMI/CORBA",
                  hours: 22,
                  topics: [
                    "Hibernate: ORM Architecture, POJO Mapping, Database Persistence",
                    "Enterprise JavaBeans (EJB): Stateful/Stateless Session Beans, Entity Beans",
                    "Distributed Computing: RMI Remote Interfaces, Stubs & Skeletons, CORBA Architecture"
                  ]
                }
              ],
              textbooks: [
                "Java 2: The Complete Reference, Herbert Schildt, Tata McGraw-Hill.",
                "Advanced Java 2 Platform How to Program, Deitel & Deitel, Prentice Hall."
              ]
            },
            {
              code: "PGCA1956",
              name: "Linux Administration",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Linux System Overview & Administration",
                  hours: 22,
                  topics: [
                    "Linux System: Distributions, Kernel vs GUI, Booting/Shutdown, vi Editor",
                    "File Systems: Hierarchy, Permissions, File Management",
                    "Package & User Management: RPM/YUM installation, User/Group management"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Servers (DNS, Apache, Mail & Samba)",
                  hours: 22,
                  topics: [
                    "DNS Server: BIND Configuration, Client Setup",
                    "Web Server: Apache HTTP Server installation & Virtual Hosts",
                    "E-Mail & Samba Servers: Postfix, POP3/IMAP, Samba SMB file/printer sharing"
                  ]
                }
              ],
              textbooks: [
                "Linux Administration: A Beginner's Guide, Wale Soyinka, McGraw-Hill.",
                "UNIX and Linux System Administration Handbook, Evi Nemeth, Pearson."
              ]
            },
            {
              code: "PGCA1932",
              name: "Information Security & Cyber Law",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Authentication, Access Control & Malware",
                  hours: 22,
                  topics: [
                    "Security Principles: CIA Triad, Functional Requirements",
                    "Authentication & Access Control: Passwords, Tokens, Biometrics, RBAC, DAC",
                    "Database Security & Malware: Encryption, Viruses, Worms, Ransomware, DoS/DDoS"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Firewalls, Cryptography & Cyber Laws",
                  hours: 22,
                  topics: [
                    "Intrusion Detection & Firewalls: Host/Network IDS, Honeypots, Firewalls, IPS",
                    "Cryptography & Protocols: DES, AES, RSA, SSL/TLS, HTTPS, IPsec",
                    "Cyber Laws & IT Act 2000: Security Policies, Indian IT Act 2000, Digital Signatures"
                  ]
                }
              ],
              textbooks: [
                "Computer Security: Principles & Practice, William Stallings, Pearson.",
                "Information Security and Cyber Laws, Surya Prakash Tripathi, Wiley India."
              ]
            },
            {
              code: "PGCA1914",
              name: "Web Technologies Lab",
              type: "Core Lab",
              category: "Practical",
              credits: 2,
              hours: 4,
              internalMarks: 70,
              externalMarks: 30,
              totalMarks: 100,
              labExperiments: [
                "Design responsive Index page for a department website.",
                "HTML layout creation using Tables, Frames, and CSS.",
                "Audio and Video media embedding into HTML5 pages.",
                "HTML Registration & Login forms with JS Client-side Validation.",
                "JavaScript interactive Calculator & Grade Evaluator.",
                "Dynamic website deployment and practical server hosting demo."
              ]
            },
            {
              code: "PGCA1922",
              name: "Advanced Java Lab",
              type: "Core Lab",
              category: "Practical",
              credits: 2,
              hours: 4,
              internalMarks: 70,
              externalMarks: 30,
              totalMarks: 100,
              labExperiments: [
                "HTTP Servlet creation with GET/POST request handling.",
                "Cookie management and Session Tracking implementation.",
                "JSP Scriptlets, Directives, and Custom Tag library programs.",
                "Struts MVC Application deployment with MySQL connectivity.",
                "Hibernate POJO mappings and database persistence CRUD.",
                "SEO Audit & Report Generation (Meta tags, sitemap.xml, robots.txt)."
              ]
            },
            {
              code: "PGCA1957",
              name: "Linux Administration Lab",
              type: "Core Lab",
              category: "Practical",
              credits: 2,
              hours: 4,
              internalMarks: 70,
              externalMarks: 30,
              totalMarks: 100,
              labExperiments: [
                "Linux OS Installation, Drive Partitioning & GRUB bootloader setup.",
                "File permission manipulation (chmod, chown) and su command usage.",
                "NIC Configuration using ip and ifconfig utilities.",
                "BIND DNS Server installation & domain name resolution setup.",
                "Apache HTTP Web Server hosting & virtual host setup.",
                "Samba Server file sharing setup with Windows OS."
              ]
            }
          ]
        },
        {
          sem: 3,
          title: "Semester 3",
          totalCredits: 28,
          totalMarks: 900,
          subjects: [
            {
              code: "PGCA1925",
              name: "Advanced Computer Networking",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Network Models, Data Link & Transport Protocols",
                  hours: 22,
                  topics: [
                    "OSI & TCP/IP Models, Transmission Media, Multiplexing",
                    "MAC Sublayer: ALOHA, CSMA/CD, CSMA/CA, Token Passing",
                    "Data Link & Transport: CRC, Sliding Window Protocols, TCP/UDP Comparison"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Routing, Wireless & Adhoc Networks",
                  hours: 22,
                  topics: [
                    "Network Layer: IPv4 Subnetting, Distance Vector Routing, Leaky Bucket Congestion Control",
                    "Wireless & Adhoc Networks: IEEE 802.11 WLAN, MANETs, Cellular 2G/3G/4G System Capacity"
                  ]
                }
              ],
              textbooks: [
                "Computer Networks, Andrew S. Tanenbaum, Prentice Hall.",
                "Data Communications & Networking, Forouzan, McGraw-Hill."
              ]
            },
            {
              code: "PGCA1926",
              name: "Artificial Intelligence & Soft Computing",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "AI Search, Knowledge Representation & NLP",
                  hours: 22,
                  topics: [
                    "AI Problems: Water Jug, 8-Queens, 8-Puzzle formulation",
                    "Heuristic Search: Hill Climbing, Simulated Annealing, A* Search",
                    "Knowledge & NLP: First Order Logic, Forward/Backward Chaining, Parsing, Soft Computing Intro"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Neural Networks, Fuzzy Logic & Genetic Algorithms",
                  hours: 22,
                  topics: [
                    "Neural Networks: Perceptrons, Backpropagation Architecture, SOM",
                    "Fuzzy Systems: Fuzzy vs Crisp Sets, Fuzzification, Defuzzification methods",
                    "Genetic Algorithms: Crossover, Mutation, Fitness Functions, Multi-level Optimization"
                  ]
                }
              ],
              textbooks: [
                "Artificial Intelligence: A Modern Approach, Russell & Norvig, Prentice Hall.",
                "Principles of Soft Computing, S.N. Sivanandam, S.N. Deepa, Wiley India."
              ]
            },
            {
              code: "PGCA1927",
              name: "Theory of Computation",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Automata & Context Free Languages",
                  hours: 22,
                  topics: [
                    "Automata Theory: DFA, NDFA, Equivalence, Mealy/Moore Models, DFA Minimization",
                    "Regular Sets: Regular Expressions, Pumping Lemma, Lexical Analysis",
                    "CFG: Derivation Trees, Chomsky Normal Form (CNF), Greibach Normal Form (GNF)"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Pushdown Automata & Turing Machines",
                  hours: 22,
                  topics: [
                    "Pushdown Automata (PDA): NPDA, Equivalence of PDA and CFG",
                    "Turing Machines (TM): Standard TM, Church-Turing Thesis, Construction of TM",
                    "Undecidability: Halting Problem, PCP, Measuring Complexity Classes"
                  ]
                }
              ],
              textbooks: [
                "Introduction to Automata Theory, Hopcroft & Ullman, Pearson.",
                "Theory of Computer Science, K.L.P. Mishra, PHI."
              ]
            },
            {
              code: "PGCA1930",
              name: "Software Project Management",
              type: "Elective-I Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "SPM Fundamentals, Costing & Risk Management",
                  hours: 22,
                  topics: [
                    "SPM Overview: Stakeholders, Processes, WBS, Schedule & Cost Estimation",
                    "Project Evaluation: Cost-Benefit Analysis, COCOMO 2, Putnam Equation, PERT & Monte Carlo Simulation"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Execution, Monitoring & Quality Management",
                  hours: 22,
                  topics: [
                    "Execution & Monitoring: Earned Value Analysis, Change Control, Software Configuration Management (SCM)",
                    "Contracts & People Management: Contract Types, Oldman-Hackman Job Model, Team Structures & Leadership"
                  ]
                }
              ],
              textbooks: [
                "Software Project Management, Bob Hughes, Mike Cotterell, Tata McGraw Hill.",
                "Software Project Management: A Unified Framework, Walker Royce, Pearson."
              ]
            },
            {
              code: "PGCA1973",
              name: "Enterprise Resource Planning",
              type: "Elective-I Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "ERP Concepts & Functional Modules",
                  hours: 22,
                  topics: [
                    "ERP Overview: Evolution, Conceptual Model, Benefits & Risks",
                    "Related Technologies: BPR, Data Warehousing, OLAP, SCM, CRM, PLM",
                    "Functional Modules: Finance, Manufacturing, HR, Plant Maintenance, Material Management"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "ERP Implementation & Strategic Trends",
                  hours: 22,
                  topics: [
                    "Implementation: Strategies, Teams, Data Migration, Project Management",
                    "Post Implementation: Maintenance, ROI Calculation, Hidden Costs, Inhibitors & Accelerators",
                    "Emerging Trends: Extended ERP, E-Commerce & E-Governance Integration, Case Studies"
                  ]
                }
              ],
              textbooks: [
                "Enterprise Resource Planning, Alexis Leon, TMH 2nd Ed.",
                "Enterprise Resource Planning Concepts and Practice, V.K. Garg, PHI."
              ]
            },
            {
              code: "PGCA1933",
              name: "Mobile Application Development",
              type: "Elective-II Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Mobile App Building Blocks & Testing",
                  hours: 22,
                  topics: [
                    "Mobile Overview: Characteristics, Frameworks, Application Models & Profiles",
                    "Building Blocks: UI Layouts, UI Elements, Data Handling",
                    "Testing: Debugging Strategies, Unit Testing & Automation"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Android & iOS Programming",
                  hours: 22,
                  topics: [
                    "Mobile Operating Systems: Features of Android, iOS, Windows, Symbian",
                    "Android Programming: Toolkit, Components, Views, Memory & Protocol Management",
                    "iOS Programming: Architecture, Layers, Event Handling, iPhone Styling & Graphics"
                  ]
                }
              ],
              textbooks: [
                "Mobile Apps Development, Anubhav Pradhan, Anil V. Deshpande.",
                "Professional Mobile Application Development, Jeff McWherter, Wiley."
              ]
            },
            {
              code: "PGCA1931",
              name: "Software Testing & Quality Assurance",
              type: "Elective-II Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Testing Strategies, Techniques & OO Testing",
                  hours: 26,
                  topics: [
                    "Testing Fundamentals: Verification/Validation, Unit/Integration/System Testing",
                    "Testing Techniques: Black Box & White Box, Basis Path, Data Flow, Equivalence Partitioning",
                    "Object Oriented Testing: Fault-Based, Scenario-Based, Class Testing"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "SQA Standards, ISO 9000 & Risk Management",
                  hours: 18,
                  topics: [
                    "SQA Concepts & Standards: Quality Attributes, Formal Reviews, ISO 9000/9001, CMMI, Six Sigma",
                    "Risk & Configuration Management: RMMM Plan, Baselines, SCM Process, Version Control"
                  ]
                }
              ],
              textbooks: [
                "Software Quality Assurance, Daniel Galin, Pearson.",
                "Software Testing Techniques, Boris Beizer, DreamTech."
              ]
            },
            {
              code: "PGCA1928",
              name: "Advanced Computer Networking Lab",
              type: "Core Lab",
              category: "Practical",
              credits: 2,
              hours: 4,
              internalMarks: 70,
              externalMarks: 30,
              totalMarks: 100,
              labExperiments: [
                "Networking Components & Cable Crimping (Straight vs Cross UTP).",
                "LAN Topologies implementation using Cisco Packet Tracer.",
                "Subnet Planning (Class A, B, C) and IP Configuration.",
                "FTP & Web Server configuration in Linux environment.",
                "Adhoc Wireless Network configuration & Access Point setup."
              ]
            },
            {
              code: "PGCA1929",
              name: "AI & Soft Computing Lab",
              type: "Core Lab",
              category: "Practical",
              credits: 4,
              hours: 4,
              internalMarks: 70,
              externalMarks: 30,
              totalMarks: 100,
              labExperiments: [
                "Logic Programming in Python for searching and family trees.",
                "Uninformed & Heuristic Search implementations (A*, BFS, DFS).",
                "NLP Text Tokenization & Bag of Words model using NLTK.",
                "Single Layer Perceptron & ADALINE/MADALINE neural nets.",
                "Fuzzy Set operations (Union, Intersection, Max-Min Composition).",
                "Genetic Algorithm optimization for mathematical functions."
              ]
            },
            {
              code: "PGCA1969",
              name: "Summer/Institutional Training",
              type: "Training",
              category: "Practical",
              credits: 2,
              hours: 4,
              internalMarks: 70,
              externalMarks: 30,
              totalMarks: 100,
              labExperiments: [
                "Presentation and evaluation of 4-week industrial/summer internship undertaken post 2nd semester."
              ]
            }
          ]
        },
        {
          sem: 4,
          title: "Semester 4",
          totalCredits: 23,
          totalMarks: 1000,
          subjects: [
            {
              code: "PGCA1976",
              name: "Machine Learning & Data Analytics using Python",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Machine Learning Algorithms & Models",
                  hours: 22,
                  topics: [
                    "ML Overview: Supervised, Unsupervised, Reinforcement Learning",
                    "Regression & Classification: Linear/Logistic Regression, KNN, Decision Trees, Random Forests, Naive Bayes, PCA, Neural Nets"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Python Data Science Ecosystem",
                  hours: 22,
                  topics: [
                    "Python Foundations: Data Types, Operators, Control Structures",
                    "NumPy & Pandas: Arrays, Indexing, DataFrames, Missing Data, GroupBy",
                    "Matplotlib: Line, Bar, Scatter, Histograms, Pie charts, Subplots"
                  ]
                }
              ],
              textbooks: [
                "Simplified Machine Learning, Pooja Sharma, BPB Publications, 2024.",
                "Machine Learning using Python, M Pradhan, U Dinesh Kumar, Wiley."
              ]
            },
            {
              code: "PGCA1958",
              name: "Advanced Web Technologies",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "PHP Server Scripting, OOP & Web Services",
                  hours: 22,
                  topics: [
                    "PHP Fundamentals: Syntax, Variables, GET/POST, Strings, Arrays",
                    "Advanced PHP & MySQL: Functions, Tables, OOPs, Forms, Sessions, Cookies",
                    "Web Services & CMS: Content Management Systems Usage & Benefits"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "XML, AJAX, jQuery, Bootstrap, Node.js & React",
                  hours: 22,
                  topics: [
                    "XML & AJAX: Elements, Attributes, DTD, Schema, AJAX usage",
                    "UI Frameworks & Runtime: jQuery UI, Bootstrap Components, Node.js Webserver",
                    "React.js: JSX, Components, State, Props, Life Cycle & Event Handling"
                  ]
                }
              ],
              textbooks: [
                "PHP: The Complete Reference, Steven Holzner, McGraw-Hill.",
                "Web Engineering: A Practitioner's Approach, Pressman & Lowe."
              ]
            },
            {
              code: "PGCA1967",
              name: "IoT & Blockchain Technology",
              type: "Elective-III Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "Internet of Things (IoT) Foundations",
                  hours: 24,
                  topics: [
                    "IoT Architecture: Physical & Logical Design, Protocols (MQTT, CoAP, ZigBee), APIs",
                    "Enabling Technologies: Wireless Sensor Networks, Cloud Computing, Embedded Systems (Arduino, Raspberry Pi)",
                    "Domain Applications: Smart Home, Cities, Healthcare, Logistics, Agriculture"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Blockchain Concepts & Cryptocurrency",
                  hours: 20,
                  topics: [
                    "Blockchain Fundamentals: Public Ledgers, Bitcoin, Smart Contracts, Consensus Algorithms, Cryptography",
                    "Bitcoin & Mining: Transactions, Block Mining, Propagation",
                    "Enterprise Blockchain: KYC, Supply Chain Financing, Cross-Border Payments, Trade Finance Networks"
                  ]
                }
              ],
              textbooks: [
                "Internet of Things: A Hands-on Approach, Arshdeep Bahga, Vijay Madisetti.",
                "Blockchain: Blueprint for a New Economy, Melanie Swan, O'Reilly."
              ]
            },
            {
              code: "PGCA1965",
              name: "NLP & Speech Recognition",
              type: "Elective-III Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                {
                  unitNumber: "Part A",
                  title: "NLP Text Processing & Language Models",
                  hours: 22,
                  topics: [
                    "Text Processing: Regular Expressions, Normalization, Edit Distance",
                    "N-Gram Models: Smoothing (Kneser-Ney, Stupid Backoff), Perplexity",
                    "Classification: Naive Bayes, Sentiment Analysis, Logistic Regression & Cross-Entropy Loss"
                  ]
                },
                {
                  unitNumber: "Part B",
                  title: "Dialogue Systems & Automatic Speech Recognition (ASR)",
                  hours: 22,
                  topics: [
                    "Chatbots & Dialogue Systems: Frame-based Systems, Dialogue State Architecture",
                    "Phonetics & Speech: Speech Sounds, Articulatory & Acoustic Phonetics",
                    "ASR & TTS: Feature Extraction (Log Mel Spectrum), CTC, Word Error Rate (WER), Text-To-Speech Synthesis"
                  ]
                }
              ],
              textbooks: [
                "Speech and Language Processing, Daniel Jurafsky, James H. Martin, Pearson 2020."
              ]
            },
            {
              code: "PGCA1977",
              name: "Machine Learning & Data Analytics Lab",
              type: "Core Lab",
              category: "Practical",
              credits: 2,
              hours: 4,
              internalMarks: 70,
              externalMarks: 30,
              totalMarks: 100,
              labExperiments: [
                "Linear Regression and Logistic Regression modeling in Python.",
                "K-Nearest Neighbors (KNN) & K-Means Clustering on real datasets.",
                "Support Vector Machines (SVM) & Principal Component Analysis (PCA).",
                "Decision Trees and Random Forest Classifier implementation.",
                "Model Accuracy comparison and visual reporting using Matplotlib."
              ]
            },
            {
              code: "PGCA1960",
              name: "Advanced Web Technologies Lab",
              type: "Core Lab",
              category: "Practical",
              credits: 2,
              hours: 4,
              internalMarks: 70,
              externalMarks: 30,
              totalMarks: 100,
              labExperiments: [
                "PHP Prime, Fibonacci, and File I/O scripts.",
                "PHP-MySQL Session Authentication & Registration portal.",
                "XML DTD/Schema validation and XSL rendering.",
                "jQuery client-side Form Validation & Password Strength checker.",
                "Bootstrap Responsive Gallery & Sign In/Sign Up UI.",
                "React.js To-Do List Application & Calculator."
              ]
            },
            {
              code: "PGCA1961",
              name: "Research / Technical Seminar",
              type: "Seminar",
              category: "Practical",
              credits: 1,
              hours: 2,
              internalMarks: 0,
              externalMarks: 100,
              totalMarks: 100,
              labExperiments: [
                "Industrial survey report, research paper presentation, and seminar defense before faculty panel."
              ]
            },
            {
              code: "PGCA1962",
              name: "Major Industrial Project",
              type: "Major Project",
              category: "Practical",
              credits: 4,
              hours: 8,
              internalMarks: 180,
              externalMarks: 120,
              totalMarks: 300,
              labExperiments: [
                "Full-stack software application development, software testing, documentation report (60-80 pages), and viva-voce examination."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "mca-2021",
      name: "MCA (Master of Computer Applications)",
      shortName: "MCA",
      batch: "Batch 2021 Onwards",
      duration: "2 Years (4 Semesters)",
      eligibility: "Passed BCA/B.Sc(CS/IT)/B.Voc with Computer as major or B.Sc/B.Com/B.A with Math at 10+2/Graduation level (or Bridge course/PGDCA). Min 50% marks (45% reserved).",
      programOutcomes: [
        "Computational Knowledge: Apply computing fundamentals & mathematical models.",
        "Problem Analysis: Formulate and solve complex computing problems.",
        "Design/Development: Evaluate systems & components meeting specified societal needs."
      ],
      semesters: [
        {
          sem: 1,
          title: "Semester 1",
          totalCredits: 24,
          totalMarks: 750,
          subjects: [
            {
              code: "PGCA-B1",
              name: "Computer Programming using C",
              type: "Bridge Course",
              category: "Theory",
              credits: 2,
              hours: 22,
              internalMarks: 50,
              externalMarks: 0,
              totalMarks: 50,
              isBridge: true,
              units: [
                { unitNumber: "Unit I", title: "Logic Development & C Fundamentals", hours: 6, topics: ["Flowcharts", "Constants", "Variables", "Operators"] },
                { unitNumber: "Unit II", title: "I/O & Control Flow", hours: 8, topics: ["printf/scanf", "if-else", "switch", "loops"] },
                { unitNumber: "Unit III", title: "Arrays & Functions", hours: 8, topics: ["Arrays", "Strings", "Functions", "OOP Intro"] }
              ]
            },
            {
              code: "PGCA-B2",
              name: "Computer Science Essentials",
              type: "Bridge Course",
              category: "Theory",
              credits: 2,
              hours: 22,
              internalMarks: 50,
              externalMarks: 0,
              totalMarks: 50,
              isBridge: true,
              units: [
                { unitNumber: "Unit I", title: "Hardware & Memory", hours: 7, topics: ["Input/Output Devices", "RAM/ROM", "Binary Arithmetic"] }
              ]
            },
            {
              code: "PGCA1917",
              name: "Discrete Structures & Optimization",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                { unitNumber: "Part A", title: "Sets & Combinatorics", hours: 24, topics: ["Set identities", "Relations", "Permutations & Combinations"] }
              ]
            },
            {
              code: "PGCA1951",
              name: "Programming in Python",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 44,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                { unitNumber: "Part A", title: "Python Fundamentals & Data Types", hours: 22, topics: ["Variables", "Loops", "Lists, Tuples, Dictionaries"] }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "bca-2021",
      name: "BCA (Bachelor of Computer Applications)",
      shortName: "BCA",
      batch: "Batch 2021 & 2024 Onwards",
      duration: "3 Years (6 Semesters)",
      eligibility: "10+2 in any stream with minimum 50% marks (45% for reserved) from a recognized Board.",
      programOutcomes: [
        "Core IT Skills: Master programming, databases, web development, and networking.",
        "Problem Solving: Develop software solutions for industrial applications."
      ],
      semesters: [
        {
          sem: 1,
          title: "Semester 1",
          totalCredits: 22,
          totalMarks: 700,
          subjects: [
            {
              code: "UGCA1901",
              name: "Programming in C",
              type: "Core Theory",
              category: "Theory",
              credits: 4,
              hours: 40,
              internalMarks: 30,
              externalMarks: 70,
              totalMarks: 100,
              units: [
                { unitNumber: "Unit I", title: "Logic Building", hours: 10, topics: ["Algorithms", "Flowcharts", "Data Types"] }
              ]
            }
          ]
        }
      ]
    }
  ]
};
