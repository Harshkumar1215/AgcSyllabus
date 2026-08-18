import json
import re

bca_2021 = {
    "id": "bca-2021",
    "name": "BCA (Bachelor of Computer Applications)",
    "shortName": "BCA 2021",
    "batch": "Batch 2021 Onwards (IKGPTU Scheme)",
    "duration": "3 Years (6 Semesters)",
    "eligibility": "10+2 in any stream / 3-Year Diploma or equivalent.",
    "semesters": [
        {
            "sem": 1,
            "title": "Semester 1",
            "totalCredits": 25,
            "totalMarks": 900,
            "subjects": [
                {
                    "code": "UGCA1901",
                    "name": "Mathematics",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Sets & Applications", "topics": ["Set: Representation, Types (Null, Singleton, Finite, Infinite, Equal, Equivalent, Disjoint, Subset, Power Set, Universal Set), Operations & Complement", "Applications of Sets in Real Life Problems"] },
                        { "unitNumber": "Unit-II", "title": "Logic Statement", "topics": ["Connectives, Logic Operations (Conjunction, Disjunction, Negation), Logical Equivalence, Tautologies & Contradictions"] },
                        { "unitNumber": "Unit-III", "title": "Matrices & Arithmetic Progression", "topics": ["Matrices: Types, Scalar Multiplication, Matrix Addition, Subtraction, Multiplication, Transpose", "Arithmetic Progression: Sum of Finite Quantities, Arithmetic Means"] },
                        { "unitNumber": "Unit-IV", "title": "Geometric Progression", "topics": ["Progressions Introduction, Geometric Series, Geometric Mean"] }
                    ],
                    "textbooks": ["Discrete Mathematics and its Applications, Kenneth H. Rosen, 6th Ed.", "College Mathematics, Schaum's Series, TMH."]
                },
                {
                    "code": "UGCA1902",
                    "name": "Fundamentals of Computer and IT",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Human Computer Interface & Hardware", "topics": ["Hardware & Software Concepts, Functional Units of CPU, Registers, System Bus, Memory Unit, Cache, Inside Computer, SMPS, Motherboard, Ports", "Input/Output Devices: Keyboard, Mouse, Scanner, OCR, OMR, Barcode Reader, Monitor, Printer, Plotter", "Memory & Data Representation: Primary/Secondary, Binary, Octal, Hex Conversions, Binary Arithmetic"] },
                        { "unitNumber": "Unit-II", "title": "Computing & Word Processing", "topics": ["Languages: Machine, Assembly, High-Level; OS as User Interface", "Word Processing: Editing, Formatting, Tables, Page Settings, Spell Check, Macros, Mail Merge, Equation Editor"] },
                        { "unitNumber": "Unit-III", "title": "Spreadsheet & Presentation Graphics", "topics": ["Spreadsheet: Worksheets, Cell Formats, Formulas, Cell References, Sorting, Filtering, Charts & Graphs", "Presentation Graphics: Templates, Views, Slide Formatting, Animation, Slide Shows"] },
                        { "unitNumber": "Unit-IV", "title": "E-Payment & Emerging Tech", "topics": ["E-Payment Systems: Secure SET, Digital Cash, E-Cheque, Smart Cards, UPI, IMPS, Crypto, Digital Signatures", "Emerging Tech: Bluetooth, Cloud Computing, Big Data, Data Mining, Mobile Computing, IoT"] }
                    ],
                    "textbooks": ["Introduction to Information Technology, ITL Education Solutions, Pearson.", "Computer Fundamentals, A. Goel, Pearson."]
                },
                {
                    "code": "UGCA1903",
                    "name": "Problem Solving using C",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Logic Development & Fundamentals", "topics": ["Flowcharts, Algorithms, Pseudocode, Character Set, Keywords, Data Types, Constants, Variables, Expressions", "Operators: Arithmetic, Unary, Relational, Logical, Assignment, Conditional", "Formatted & Unformatted Console I/O"] },
                        { "unitNumber": "Unit-II", "title": "Control Statements & Strings", "topics": ["Loops: while, do-while, for, nested loops, if-else, switch, break, continue", "Strings & Storage Classes: Automatic, External, Static Variables"] },
                        { "unitNumber": "Unit-III", "title": "Functions & Arrays", "topics": ["Functions: Definition, Arguments, Call by Value/Reference, Prototypes, Recursion", "Arrays: 1D & Multi-Dimensional Processing"] },
                        { "unitNumber": "Unit-IV", "title": "Structures, Pointers & File Handling", "topics": ["Structures & Unions: User Defined Types, Pointers to Structures", "Pointers & File Handling: Address-of, Dereferencing, File Operations, Modes, Pointers"] }
                    ],
                    "textbooks": ["Programming in ANSI C, E. Balagurusamy, TMH.", "Let us C, Yashvant Kanetkar, BPB."]
                },
                {
                    "code": "UGCA1904",
                    "name": "Workshop on Desktop Publishing",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Design and print Title Page of Magazine/Book",
                        "Prepare multiple flex designs using DTP tools",
                        "Prepare NSS Certificates using College/University logos",
                        "Design 5 Business Cards & Envelopes with company logos",
                        "Design & Print Invoices, Newsletters, Invitation Cards, Brochures",
                        "Design college logos as watermark and motivation playcards",
                        "Design flex collages, question papers & 20-page assignment book"
                    ]
                },
                {
                    "code": "UGCA1905",
                    "name": "Problem Solving using C Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Name Display, Addition, Square, Average of 3 numbers, ASCII value",
                        "Quotient/Remainder, Simple Interest, Net Salary Calculation, Circle Area",
                        "Cube Volume, Unformatted I/O, Rectangle Area, Nested If Largest Number",
                        "Multiplication Table (for/while), Switch Calculator, Prime Number Check",
                        "Functions, Factorial, Matrix Sum, String Length/Copy/Compare/Reverse",
                        "Pointers, Structure vs Union memory, Student I-Card Structure, File Read/Write"
                    ]
                },
                {
                    "code": "UGCA1906",
                    "name": "Fundamentals of Computer and IT Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "MS-Word: Drop Cap, Text Effects, Headers/Footers, Mail Merge, Resumes, Newsletters",
                        "MS-Excel: Schedulers, Formulas (VLOOKUP, AVERAGE), Cell Referencing, Pivot Tables",
                        "MS-PowerPoint: Slide Master, Audio/Video Embedding, Animations, Slide Transitions",
                        "Internet: Web Browser Setup, Email Account, Online Banking & Bill Payments"
                    ]
                },
                {
                    "code": "BTHU103-18",
                    "name": "English",
                    "type": "AECC",
                    "category": "Theory",
                    "credits": 1,
                    "hours": 15,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Theory of Communication", "topics": ["Types & Modes of Communication, Verbal & Non-Verbal"] },
                        { "unitNumber": "Part II", "title": "Language & Reading", "topics": ["Intra-personal, Inter-personal, Group Communication, Barriers & Strategies, Comprehension & Summarizing"] },
                        { "unitNumber": "Part III", "title": "Translation & Text Analysis", "topics": ["Translation (Hindi/Punjabi to English), Literary & Knowledge Texts"] },
                        { "unitNumber": "Part IV", "title": "Writing Skills", "topics": ["Report Writing, Letter Writing, Note Making & Documenting"] }
                    ],
                    "textbooks": ["Fluency in English - Part II, Oxford University Press.", "Business English, Pearson."]
                },
                {
                    "code": "HVPE101-18",
                    "name": "Human Values, De-addiction and Traffic Rules",
                    "type": "AECC",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Value Education & Self Exploration", "topics": ["Guidelines of Value Education, Process of Self Exploration, Basic Human Aspirations (Happiness & Prosperity)"] },
                        { "unitNumber": "Part II", "title": "Self & Body Co-existence", "topics": ["Understanding Human Being as Co-existence of Self (I) and Body, Sanyama & Svasthya"] },
                        { "unitNumber": "Part III", "title": "Harmony in Family & Society", "topics": ["Harmony in Family, Society & Entire Existence, Existence as Co-existence"] },
                        { "unitNumber": "Part IV", "title": "Holistic Development", "topics": ["Implication of Right Understanding, Professional Ethics"] }
                    ],
                    "textbooks": ["A Foundation Course in Value Education, R.R. Gaur, R. Sangal, G.P. Bagaria."]
                }
            ]
        },
        {
            "sem": 2,
            "title": "Semester 2",
            "totalCredits": 21,
            "totalMarks": 725,
            "subjects": [
                {
                    "code": "UGCA1907",
                    "name": "Fundamentals of Statistics",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Statistics & Collection of Data", "topics": ["Origin, Scope, Functions, Uses, Limitations & Distrust of Statistics", "Primary & Secondary Data Collection, Statistical Errors, Rounding Off"] },
                        { "unitNumber": "Unit-II", "title": "Classification & Data Presentation", "topics": ["Frequency Distribution, Tabular Presentation Rules & Types", "Graphic & Diagrammatic Presentation: Histograms, Polygons, Ogive Curves"] },
                        { "unitNumber": "Unit-III", "title": "Measures of Central Tendency", "topics": ["Arithmetic Mean, Median, Mode, Harmonic Mean: Calculation, Merits & Demerits"] },
                        { "unitNumber": "Unit-IV", "title": "Measures of Dispersion", "topics": ["Range, Standard Deviation, Mean Deviation, Coefficient of Variation"] }
                    ],
                    "textbooks": ["Statistics and Data Analysis, Abebe, Daniels, McKean.", "Introductory Statistics, Weiss, N.A."]
                },
                {
                    "code": "UGCA1908",
                    "name": "Computer System Architecture",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Logic Gates & Boolean Algebra", "topics": ["Logic Gates: Basic & Universal, K-Maps, SOP/POS Minimization"] },
                        { "unitNumber": "Unit-II", "title": "Combinational Circuits", "topics": ["Half/Full Adders & Subtractors, Parallel Binary Adder, MUX/DEMUX, Encoders & Decoders"] },
                        { "unitNumber": "Unit-III", "title": "Sequential Logic Circuits", "topics": ["Latches, RS, JK, Master-Slave JK, D, T Flip-Flops, Race Around Condition"] },
                        { "unitNumber": "Unit-IV", "title": "Computer Organization & Bus System", "topics": ["Von Neumann Architecture, RISC/CISC, Instruction Formats, 16-Bit Common Bus System"] }
                    ],
                    "textbooks": ["Computer System Architecture, M.M. Mano, PHI.", "Modern Digital Electronics, R.P. Jain."]
                },
                {
                    "code": "UGCA1909",
                    "name": "Object Oriented Programming using C++",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Principles of OOP", "topics": ["OOP Features, Procedure vs OOP, C++ Program Structure & Compilation"] },
                        { "unitNumber": "Unit-II", "title": "Classes, Objects & Constructors", "topics": ["Class Definition, Member Functions, Access Specifiers, Array of Objects", "Constructors: Default, Parameterized, Copy, Destructors"] },
                        { "unitNumber": "Unit-III", "title": "Inheritance & Operator Overloading", "topics": ["Single, Multiple, Multilevel, Hierarchical, Hybrid Inheritance", "Operator Overloading: Unary & Binary Overloading Rules"] },
                        { "unitNumber": "Unit-IV", "title": "Polymorphism & File Handling", "topics": ["Virtual Functions, Pure Virtual Functions, Abstract Classes, File I/O Operations"] }
                    ],
                    "textbooks": ["Object Oriented Programming with C++, E. Balagurusamy.", "Object Oriented Programming in Turbo C++, Robert Lafore."]
                },
                {
                    "code": "UGCA1910",
                    "name": "Object Oriented Programming using C++ Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Reference Variables Swapping, Largest of 3 Numbers, Factorials",
                        "Bank Account Class with Deposit/Withdrawal & Array of Objects",
                        "Function Overloading for Triangle Area Calculation",
                        "Inheritance: Publication Class (Book/Tape) & Student/Exam/Result",
                        "Unary ++ & Binary + Operator Overloading, Virtual Functions, Abstract Classes, File I/O"
                    ]
                },
                {
                    "code": "UGCA1911",
                    "name": "Fundamentals of Statistics Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Data Sorting, Max/Min Market Data, Count Function in Excel",
                        "Tabular & Graphical Strength Display, Average Marks Calculation",
                        "Frequency Distributions (Histogram, Polygon, Ogive Curves)",
                        "Median, Mode & Dispersion (Range, Standard Deviation) in Spreadsheet"
                    ]
                },
                {
                    "code": "UGCA1912",
                    "name": "Computer System Architecture Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Logic Gates & Universal Gates Truth Table Verification",
                        "Half/Full Adder & Subtractor Circuits",
                        "Decoders, Encoders, MUX & DEMUX Circuits",
                        "Flip-Flops (SR, JK, Master-Slave, D, T)",
                        "Asynchronous & Synchronous Up/Down/MOD-N Counters"
                    ]
                },
                {
                    "code": "EVS102-18",
                    "name": "Environmental Studies",
                    "type": "AECC",
                    "category": "Theory",
                    "credits": 2,
                    "hours": 22,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Multidisciplinary Nature & Natural Resources", "topics": ["Scope, Importance, Overexploitation of Natural Resources"] },
                        { "unitNumber": "Part II", "title": "Ecosystems", "topics": ["Structure, Energy Flow, Food Chains, Food Webs, Ecological Pyramids"] },
                        { "unitNumber": "Part III", "title": "Biodiversity & Pollution", "topics": ["Levels, Threats, Values & Conservation of Biodiversity, Air/Water/Soil/Noise Pollution"] },
                        { "unitNumber": "Part IV", "title": "Social Issues & Human Population", "topics": ["Climate Change, Global Warming, Ozone Depletion, Disaster Management, Field Work"] }
                    ],
                    "textbooks": ["Text Book for Environmental Studies, Bharucha, Erach, UGC."]
                }
            ]
        },
        {
            "sem": 3,
            "title": "Semester 3",
            "totalCredits": 23,
            "totalMarks": 775,
            "subjects": [
                {
                    "code": "UGCA1913",
                    "name": "Computer Networks",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Types of Networks & Channels", "topics": ["LAN, MAN, WAN, Topologies (Bus, Star, Ring, Mesh, Tree, Hybrid), Transmission Media, Switching Techniques"] },
                        { "unitNumber": "Unit-II", "title": "Data Communication & Network Layer", "topics": ["Modems, Transmission Modes, MAC Sublayer (CSMA/CD), IEEE Standards (802.3, 802.4, 802.5), Routing Algorithms"] },
                        { "unitNumber": "Unit-III", "title": "Reference Models", "topics": ["OSI vs TCP/IP Reference Models, Transmission Impairments, Multiplexing"] },
                        { "unitNumber": "Unit-IV", "title": "Data Link & Transport Layers", "topics": ["Framing, Error Control, Flow Control, TCP/UDP Protocols"] },
                        { "unitNumber": "Unit-V", "title": "Application Layer Protocols", "topics": ["Session & Presentation Layers, Cryptography, WWW, DNS, Email, FTP, HTTP"] }
                    ],
                    "textbooks": ["Computer Networks, Tanenbaum, Andrew, 5th Ed.", "Data Communication and Networking, Behrouz A. Forouzan."]
                },
                {
                    "code": "UGCA1914",
                    "name": "Programming in Python",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Python Overview & Fundamentals", "topics": ["Features, History, Environment Variables, Data Types, Operators & Input/Output"] },
                        { "unitNumber": "Unit-II", "title": "Control Structures & Data Types", "topics": ["Loops, Decision Statements, Lists, Tuples, Sets, Dictionaries, String Methods"] },
                        { "unitNumber": "Unit-III", "title": "Functions & Modules", "topics": ["User Defined Functions, Recursion, Modules Creation & Import, Packages"] },
                        { "unitNumber": "Unit-IV", "title": "Exceptions, Files & OOPS", "topics": ["Built-in & User Exceptions, File Read/Write Operations, Classes, Objects & Garbage Collection"] }
                    ],
                    "textbooks": ["Programming in Python, Pooja Sharma, BPB.", "Core Python Programming, R. Nageswara Rao."]
                },
                {
                    "code": "UGCA1915",
                    "name": "Data Structures",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Arrays, Pointers & Recursion", "topics": ["Algorithms, Complexity, Arrays (1D & Multi-D), Pointers, Strings"] },
                        { "unitNumber": "Unit-II", "title": "Stacks & Queues", "topics": ["Stack Operations, Applications, Infix to Postfix; Queues, Circular Queue, Deque, Priority Queue"] },
                        { "unitNumber": "Unit-III", "title": "Linked Lists & Trees", "topics": ["Singly, Doubly, Circular Linked Lists; Binary Trees, BST, AVL Trees, B-Trees"] },
                        { "unitNumber": "Unit-IV", "title": "Graphs, Sorting & Hashing", "topics": ["Graph Traversals (BFS, DFS), Shortest Path, Sorting (Quick, Merge, Selection, Bubble), Hashing"] }
                    ],
                    "textbooks": ["Data Structures and Algorithms Implementation through C, Brijesh Bakariya.", "Data Structures and Program Design in C, Kruse R.L."]
                },
                {
                    "code": "UGCA1916",
                    "name": "Computer Networks Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Networking Components: Hubs, Switches, Routers, LAN Adapters",
                        "Straight & Cross Cable Preparation with Crimping Tools",
                        "LAN Topologies Creation & TCP/IP Configuration",
                        "Resource Sharing (File & Printer) & Subnetting",
                        "FTP & Proxy Server Setup, Ping & Ipconfig Troubleshooting"
                    ]
                },
                {
                    "code": "UGCA1917",
                    "name": "Programming in Python Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Arithmetic, 2D/3D Shape Calculations, Quadratic Roots",
                        "Loops, Multiplication Tables, Fibonacci Series, Factorials, Prime Numbers",
                        "Matrix Transpose & Multiplication, String Vowels & Palindromes",
                        "Functions, Factorial Module Creation, Rectangle/Circle Class, File Read/Append"
                    ]
                },
                {
                    "code": "UGCA1918",
                    "name": "Data Structures Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Array Operations: Insertion, Deletion, Merging, Matrix Multiplication",
                        "String User Defined Functions & Recursion",
                        "Stack & Queue Implementation (Array & Pointers)",
                        "Linked List (Singly/Doubly) & Binary Search Tree",
                        "BFS/DFS Graph Traversals & Sorting Algorithms (Selection, Insertion, Quick, Merge, Bubble)"
                    ]
                },
                {
                    "code": "UGCA1919",
                    "name": "PC Assembly & Troubleshooting",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Computer Hardware Overview", "topics": ["Hardware Components, System Modules, Peripheral Devices, Notebook vs Desktop Processors"] },
                        { "unitNumber": "Unit II", "title": "System Setup & Booting", "topics": ["Microcomputer Assembly, System Setup, Booting Types & Configuration"] },
                        { "unitNumber": "Unit III", "title": "Peripherals & Network Sharing", "topics": ["Printers & Scanners Working, Installation, Sharing Printers over LAN"] },
                        { "unitNumber": "Unit IV", "title": "Troubleshooting & Motherboards", "topics": ["Memory & Hard Drive Diagnostics, Boot Failure Troubleshooting, Motherboard Selection & Replacement"] }
                    ],
                    "textbooks": ["PC Hardware: The Complete Reference, McGraw-Hill."]
                },
                {
                    "code": "UGCA1920",
                    "name": "PC Assembly & Troubleshooting Laboratory",
                    "type": "Skill Enhancement Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 30,
                    "externalMarks": 20,
                    "totalMarks": 50,
                    "labExperiments": [
                        "Assembling and De-Assembling Computer Systems",
                        "Microsoft Windows OS (XP/7/8/10) Installation & Driver Setup",
                        "Firewall & Antivirus Configuration",
                        "Printers, Scanners, Webcams & Projectors Configuration",
                        "Multiple OS Dual Booting & Diagnostics"
                    ]
                }
            ]
        },
        {
            "sem": 4,
            "title": "Semester 4",
            "totalCredits": 23,
            "totalMarks": 775,
            "subjects": [
                {
                    "code": "UGCA1921",
                    "name": "Software Engineering",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit 1", "title": "Nature of Software & Models", "topics": ["Need of Software Engineering, Prescriptive Process Models, Unified Process"] },
                        { "unitNumber": "Unit 2", "title": "System Analyst & SRS", "topics": ["SRS Properties, Functional & Non-Functional Requirements, Decision Trees/Tables, Cost Estimation"] },
                        { "unitNumber": "Unit 3", "title": "Software Design Activities", "topics": ["Cohesion & Coupling, Structured Analysis, Function vs Object-Oriented Design"] },
                        { "unitNumber": "Unit 4", "title": "Testing & Metrics", "topics": ["Unit, Integration, System Testing, Maintenance, Software Metrics & Measurement"] }
                    ],
                    "textbooks": ["Software Engineering: A Practitioner's Approach, Pressman, 7th Ed.", "An Integrated Approach to Software Engineering, Pankaj Jalote."]
                },
                {
                    "code": "UGCA1922",
                    "name": "Database Management Systems",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "DBMS Architecture & Models", "topics": ["3-Level Architecture, Hierarchical, Network & Relational Models, ER Diagrams"] },
                        { "unitNumber": "Unit-II", "title": "Relational Algebra, SQL & PL/SQL", "topics": ["SQL (DDL, DML, DCL), PL/SQL Cursors, Procedures, Triggers"] },
                        { "unitNumber": "Unit-III", "title": "Normalization", "topics": ["1NF, 2NF, 3NF, BCNF, 4NF, 5NF, DKNF Dependencies"] },
                        { "unitNumber": "Unit-IV", "title": "Concurrency & Distributed DB", "topics": ["Database Recovery, Concurrency Control, Security, Distributed Databases"] }
                    ],
                    "textbooks": ["An Introduction to Database System, Bipin C. Desai.", "Database System Concepts, Silberschatz, Korth, Sudarshan."]
                },
                {
                    "code": "UGCA1923",
                    "name": "Operating Systems",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Fundamentals & Process Management", "topics": ["OS Functions, Kernel/Shell, PCB, Schedulers, Process Synchronization", "CPU Scheduling: FCFS, SJF, Round-Robin, Multilevel Queue"] },
                        { "unitNumber": "Unit-II", "title": "Memory Management", "topics": ["Paging, Segmentation, Virtual Memory, Demand Paging, Page Replacement"] },
                        { "unitNumber": "Unit-III", "title": "I/O & File Management", "topics": ["Device Drivers, Disk Storage, Directory Structures, Remote File Systems"] },
                        { "unitNumber": "Unit-IV", "title": "Advanced OS & Linux Case Study", "topics": ["Distributed, Multiprocessor, Real-Time OS, Linux Case Study"] }
                    ],
                    "textbooks": ["Operating System Principles, Silberschatz & Galvin.", "Principles of Operating System, Naresh Chauhan."]
                },
                {
                    "code": "UGCA1924",
                    "name": "Software Engineering Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Project Scope Definition (College Automation / Banking System)",
                        "SRS & UML Use Case Model Development",
                        "Class Diagrams & Sequence Diagrams",
                        "Data Flow Diagrams (Level-0, Level-1) & Data Dictionary",
                        "COCOMO Effort/Cost Estimation & Cyclomatic Complexity Metrics"
                    ]
                },
                {
                    "code": "UGCA1925",
                    "name": "Database Management Systems Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "DDL, DML, DCL Commands (CREATE, ALTER, DROP, INSERT, UPDATE, DELETE)",
                        "Nested Queries, Aggregate Functions & Order By",
                        "Library Schema SQL Queries & Views Creation",
                        "Order Database SQL Queries & UNION Operations",
                        "PL/SQL Blocks: Loops, Triggers, Rowcount & Salary Updates"
                    ]
                },
                {
                    "code": "UGCA1926",
                    "name": "Operating Systems Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Windows & Linux OS Installation & Dual Booting",
                        "CPU Scheduling Simulation (FCFS, SJF, Round-Robin)",
                        "Vi Editor Commands & Navigation",
                        "Shell Scripting: Variables, I/O, Arithmetic & Control Statements (if, while, for)"
                    ]
                },
                {
                    "code": "UGCA1927",
                    "name": "Web Designing",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Internet Basics & HTML", "topics": ["Client IP, Domains, HTML Basic Formatting Tags, Colors & Styles"] },
                        { "unitNumber": "Unit-II", "title": "Lists, Frames, Links & Tables", "topics": ["Unordered/Ordered Lists, Adding Images, Frames, CSS, Hyperlinks, Tables (Colspan/Rowspan)"] },
                        { "unitNumber": "Unit-III", "title": "HTML Forms", "topics": ["Form Elements: Text, Password, Buttons, Checkbox, Radio, Select, Text Area"] },
                        { "unitNumber": "Unit-IV", "title": "JavaScript Fundamentals", "topics": ["Variables, Operators, Loops, Functions, Strings, Arrays, Dates, Math, JSON"] }
                    ],
                    "textbooks": ["Internet for Everyone, Alexis Leon.", "Fundamentals of Internet and WWW, Greenlaw & Heppe."]
                },
                {
                    "code": "UGCA1928",
                    "name": "Web Designing Laboratory",
                    "type": "Skill Enhancement Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 30,
                    "externalMarks": 20,
                    "totalMarks": 50,
                    "labExperiments": [
                        "Simple HTML Tags, Index Page, College Letterhead & Bio-Data",
                        "Audio/Video Embedding & Page Hyperlinking",
                        "Department Timetable & Multi-Pane Frame Layouts",
                        "JavaScript Login & Registration Form Validation",
                        "Institute/Department Website Development Project"
                    ]
                }
            ]
        },
        {
            "sem": 5,
            "title": "Semester 5",
            "totalCredits": 23,
            "totalMarks": 875,
            "subjects": [
                {
                    "code": "UGCA1929",
                    "name": "Programming in PHP",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Introduction to PHP", "topics": ["Evolution, Comparison, Hardware/Software Req, Basic Syntax, Data Types, Operators, Scope"] },
                        { "unitNumber": "Unit-II", "title": "Control Statements, Functions & Arrays", "topics": ["if/elseif/switch/while/for Loops, User Defined Functions, String Functions, Array Anatomy & foreach Loop"] },
                        { "unitNumber": "Unit-III", "title": "Forms & Files", "topics": ["Superglobal Variables, Form Inputs, File Handling, Directories, File Upload/Download"] },
                        { "unitNumber": "Unit-IV", "title": "Database Connectivity with MySQL", "topics": ["RDBMS Connection, Executing DML (Insert, Update, Delete, Select) Queries"] }
                    ],
                    "textbooks": ["PHP: The Complete Reference, Steven Holzner, TMH.", "Programming PHP, Kevin Tatroe, O'Reilly."]
                },
                {
                    "code": "UGCA1930",
                    "name": "Programming in PHP Laboratory",
                    "type": "Skill Enhancement Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 30,
                    "externalMarks": 20,
                    "totalMarks": 50,
                    "labExperiments": [
                        "User Input Arithmetic, 2D Shape Area & Quadratic Roots",
                        "Loops, Factorial, Prime Numbers & Marks Grade Calculation",
                        "Matrix Operations, Vowels Counting & String Palindromes",
                        "Functions, Upper/Lower Case String Count, User Login Form",
                        "File Upload & Download Scripts"
                    ]
                },
                {
                    "code": "UGCA1931",
                    "name": "Data Warehouse and Mining",
                    "type": "Elective-I Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Data Warehousing Intro", "topics": ["Operational vs Informational Data, Data Warehouse Architecture, Data Marts, Metadata"] },
                        { "unitNumber": "Unit-II", "title": "Data Pre-processing & Schemas", "topics": ["Multidimensional Data Model, Star, Snowflake & Fact Constellation Schemas, OLAP Operations"] },
                        { "unitNumber": "Unit-III", "title": "Data Mining & Association Rules", "topics": ["Mining Process, Attribute-Oriented Induction, Apriori Algorithm"] },
                        { "unitNumber": "Unit-IV", "title": "Classification & Clustering", "topics": ["Decision Tree Induction, Classifier Accuracy, Clustering Methods & Visualization"] }
                    ],
                    "textbooks": ["Data Warehousing, Data Mining & OLAP, Berson, TMH.", "Data Mining Concepts and Techniques, Han J., Kamber M."]
                },
                {
                    "code": "UGCA1937",
                    "name": "Data Warehouse and Mining Laboratory",
                    "type": "Elective-I Lab",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "WEKA and R Tools Installation & Interface Overview",
                        "Data Preprocessing Techniques",
                        "Apriori Association Rule Mining Implementation",
                        "Decision Tree Classification & K-Means Clustering",
                        "Data Visualization Tools Exercises"
                    ]
                },
                {
                    "code": "UGCA1932",
                    "name": "Programming in Java",
                    "type": "Elective-I Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Java Fundamentals", "topics": ["Features, API, Data Types, String Class, Operators, Control Statements"] },
                        { "unitNumber": "Unit-II", "title": "Classes, Objects & Inheritance", "topics": ["Constructors, Overloading, Static Members, Inheritance, Superclass Methods, Polymorphism"] },
                        { "unitNumber": "Unit-III", "title": "Arrays, Interfaces & Exceptions", "topics": ["2D Arrays, String Tokenizer, Interfaces, Packages, Try-Catch Exception Handling"] },
                        { "unitNumber": "Unit-IV", "title": "Multithreading & Applets", "topics": ["Thread Life Cycle, Scheduler, Synchronization, Applets & File I/O Streams"] }
                    ],
                    "textbooks": ["Programming with Java A Primer, E. Balagurusamy.", "Java, The Complete Reference, Herbert Schildt."]
                },
                {
                    "code": "UGCA1938",
                    "name": "Programming in Java Laboratory",
                    "type": "Elective-I Lab",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Basic Arithmetic, Area Calculations, Temperature Conversion",
                        "Control Flow: Quadratic Equation, Greatest of 3, Weekday Switch",
                        "Arrays & Strings: Single & 2D Array Sorting, Substring, Vowels Count",
                        "Exception Handling (Divide by Zero, Array Bounds) & Multithreading",
                        "Multiple Inheritance using Interfaces, Packages Creation & File I/O"
                    ]
                },
                {
                    "code": "UGCA1934",
                    "name": "Computer Graphics",
                    "type": "Elective-II Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Graphic Hardware & Displays", "topics": ["Input Devices, Refresh CRT, Raster/Random Scan, Shadow Mask, Color Models (RGB/CMY), Virtual Reality"] },
                        { "unitNumber": "Unit-II", "title": "Scan Conversions", "topics": ["Bresenham's Line & Circle Algorithms, Midpoint Ellipse Algorithm, Area Fill Techniques"] },
                        { "unitNumber": "Unit-III", "title": "2D Transformations & Clipping", "topics": ["Translation, Scaling, Rotation, Reflection, Shearing, Cohen-Sutherland & Liang-Barsky Line Clipping"] },
                        { "unitNumber": "Unit-IV", "title": "3D Graphics & Projections", "topics": ["3D Transformations, Parallel & Perspective Projections, Color Shading, Morphing"] }
                    ],
                    "textbooks": ["Computer Graphics, D. Hearn and M.P. Baker, PHI.", "Computer Graphics Principles & Practices, Foley, Van Dam."]
                },
                {
                    "code": "UGCA1940",
                    "name": "Computer Graphics Laboratory",
                    "type": "Elective-II Lab",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Primitive Graphics Functions (putpixel, circle, rectangle, arc, floodfill)",
                        "Logo Design using Primitive Functions",
                        "Line Drawing Algorithms: Direct Method, DDA & Bresenham's",
                        "Circle & Ellipse Midpoint Algorithm Implementation",
                        "2D Transformations: Translation, Scaling, Rotation, Reflection, Shearing & Mini Project Game"
                    ]
                }
            ]
        },
        {
            "sem": 6,
            "title": "Semester 6",
            "totalCredits": 25,
            "totalMarks": 875,
            "subjects": [
                {
                    "code": "UGCA1943",
                    "name": "Android Programming",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "Android Overview & Architecture", "topics": ["Characteristics of Mobile Apps, Android Architecture, UI Design, Application Data Management"] },
                        { "unitNumber": "Unit-II", "title": "Cloud Services & Hardware Integration", "topics": ["Networking, Hardware Sensors, Cloud Integration"] },
                        { "unitNumber": "Unit-III", "title": "Enterprise & Testing", "topics": ["Performance, Scalability, Security, Testing Methodologies for Mobile Apps"] },
                        { "unitNumber": "Unit-IV", "title": "Android Project Structure", "topics": ["Directory Layout, Resources Folders, Values Folder, Android XML Layouts"] }
                    ],
                    "textbooks": ["Android Studio Application Development, Belen Cruz, Packt.", "Android for Programmers, Deitel & Deitel, Prentice Hall."]
                },
                {
                    "code": "UGCA1944",
                    "name": "Android Programming Laboratory",
                    "type": "Skill Enhancement Lab",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 30,
                    "externalMarks": 20,
                    "totalMarks": 50,
                    "labExperiments": [
                        "Android SDK Setup & Java Classes Overriding",
                        "Directory Structure & XML Layout Design",
                        "UI Controls: Text Boxes, Buttons, Checkboxes, Radio Buttons",
                        "Intents, Intent Filters, Activities, Services, Action Bar & Menus",
                        "Media Player, Camera Access, Location Services & Hardware Sensors"
                    ]
                },
                {
                    "code": "UGCA1945",
                    "name": "Artificial Intelligence",
                    "type": "Elective-III Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "AI Problems & Knowledge Representation", "topics": ["Toy & Real World Problems (Tic-Tac-Toe, Water Jug, 8-Queens), Propositional & First Order Logic"] },
                        { "unitNumber": "Unit-II", "title": "Uncertain Knowledge & Reasoning", "topics": ["Bayes Rule, Belief Networks, Fuzzy Sets & Fuzzy Logic, Associative Networks"] },
                        { "unitNumber": "Unit-III", "title": "Search Strategies", "topics": ["Uninformed (DFS, BFS, Uniform Cost) & Heuristic Search (Hill Climbing, A*, Genetic Algorithms)"] },
                        { "unitNumber": "Unit-IV", "title": "NLP, Pattern Recognition & Expert Systems", "topics": ["Grammars, Parsing, Syntactic Classification, Speech Recognition, Expert Systems Architecture"] }
                    ],
                    "textbooks": ["Artificial Intelligence: A Modern Approach, Russel & Norvig.", "Artificial Intelligence, Elaine Rich, Kevin Knight."]
                },
                {
                    "code": "UGCA1951",
                    "name": "Artificial Intelligence Laboratory",
                    "type": "Elective-III Lab",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Logic Programming in Python & Prime Number Checker",
                        "Family Tree Parser & Relationship Inference",
                        "Puzzle Solver Script & Naive Bayes Classifier Implementation",
                        "Fuzzy Control System for Restaurant Tipping",
                        "Uninformed & Heuristic Search Algorithms, Text Tokenization & Speech Visualization"
                    ]
                },
                {
                    "code": "UGCA1946",
                    "name": "R Programming",
                    "type": "Elective-III Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit-I", "title": "R Fundamentals & Vectors", "topics": ["R Interactive/Batch Mode, Packages, Vectors, Matrices & Arrays Operations"] },
                        { "unitNumber": "Unit-II", "title": "Lists, Data Frames & Structures", "topics": ["List Operations, Data Frames Merging, Factors, Control Statements"] },
                        { "unitNumber": "Unit-III", "title": "OOP, I/O & Strings", "topics": ["S3 vs S4 Classes, File Reading/Writing, String Functions (grep, paste, substr)"] },
                        { "unitNumber": "Unit-IV", "title": "Graphics & Simulation", "topics": ["3D Plots, Debugging Facilities, Random Number Generation, Linear Model Simulation"] }
                    ],
                    "textbooks": ["The Art of R Programming, Norman Matloff.", "R Programming for Data Science, Roger D. Peng."]
                },
                {
                    "code": "UGCA1952",
                    "name": "R Programming Laboratory",
                    "type": "Elective-III Lab",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "User Input Display, Sequence Means, Random Vectors",
                        "Fibonacci Numbers, Prime Numbers & Factors Calculation",
                        "Matrix to 1D Array Conversion & 3D Matrices Operations",
                        "Data Frames Structure, Statistical Summaries & Column Extractions",
                        "Matrix Row/Column Naming & Type Conversion Experiments"
                    ]
                }
            ]
        }
    ]
}

# Read existing syllabusData.js
with open("c:/Users/harsh/Desktop/AgcSyllabus/syllabusData.js", "r", encoding="utf-8") as f:
    text = f.read()

# Extract bca-2025, mca-2025, mca-2021
bca_2025_match = re.search(r'\{\s*"id":\s*"bca-2025".*?\n    \},', text, re.DOTALL)
mca_2025_match = re.search(r'\{\s*id:\s*"mca-2025".*?\n    \},', text, re.DOTALL)
mca_2021_match = re.search(r'\{\s*id:\s*"mca-2021".*?\n    \}', text, re.DOTALL)

bca_2025_str = bca_2025_match.group(0) if bca_2025_match else ""
mca_2025_str = mca_2025_match.group(0) if mca_2025_match else ""
mca_2021_str = mca_2021_match.group(0) if mca_2021_match else ""

bca_2021_str = json.dumps(bca_2021, indent=6)

new_content = f"""/**
 * AGC Syllabus Hub Data Source
 * Amritsar Group of Colleges (AGC) & IKGPTU
 * Master of Computer Applications (MCA Batch 2025 & 2021) & Bachelor of Computer Applications (BCA Batch 2025 & 2021)
 */

const SYLLABUS_DATA = {{
  university: "I. K. Gujral Punjab Technical University Jalandhar",
  college: "Amritsar Group of Colleges (AGC Syllabus Hub)",
  courses: [
{bca_2025_str}
{bca_2021_str},
{mca_2025_str}
{mca_2021_str}
  ]
}};
"""

with open("c:/Users/harsh/Desktop/AgcSyllabus/syllabusData.js", "w", encoding="utf-8") as f:
    f.write(new_content)

print("Updated syllabusData.js with BCA 2021 successfully!")
