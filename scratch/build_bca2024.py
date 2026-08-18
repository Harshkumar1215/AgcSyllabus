import json

bca_2024 = {
    "id": "bca-2024",
    "name": "BCA (Bachelor of Computer Applications)",
    "shortName": "BCA 2024",
    "batch": "Batch 2024 Onwards (AGC Department Scheme)",
    "duration": "3 Years (6 Semesters)",
    "eligibility": "10+2 in any stream from recognized Board/University.",
    "semesters": [
        {
            "sem": 1,
            "title": "Semester 1",
            "totalCredits": 20,
            "totalMarks": 800,
            "subjects": [
                {
                    "code": "BCA24101",
                    "name": "Multidisciplinary Mathematics",
                    "type": "Multidisciplinary",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Sets & Relations", "topics": ["Set: Representation, Types (Null, Singleton, Finite, Infinite, Equal, Equivalent, Disjoint, Subset, Power Set, Universal Set, Complement)", "Operations on Sets, Venn diagrams, Applications of Sets", "Relations & Functions: Ordered Pairs, Cartesian Product, Equivalence Relations, Function Compositions"] },
                        { "unitNumber": "Part II", "title": "Logic Statement", "topics": ["Connectives, Logic Operations (Conjunction, Disjunction, Negation), Logical Equivalence, Tautologies & Contradictions"] },
                        { "unitNumber": "Part III", "title": "Matrices & Progressions", "topics": ["Matrices: Types, Addition, Subtraction, Multiplication, Transpose, Inverse, System of Linear Equations", "Progressions: Arithmetic Progression (AP), AP Sum & Means; Geometric Progression (GP), GP Sum & Means"] },
                        { "unitNumber": "Part IV", "title": "Probability", "topics": ["Random Experiment, Sample Space, Elementary & Compound Events, Mutually Exclusive Events, Conditional Probability"] }
                    ],
                    "textbooks": ["Discrete Mathematics and its Applications, Kenneth H. Rosen, 6th Ed.", "Elementary Mathematics, Dr. RD Sharma."]
                },
                {
                    "code": "BCA24102",
                    "name": "Introduction to Computer & Information Technology",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Human Computer Interface & Data Representation", "topics": ["Hardware & Software Concepts, Functional Units of CPU, System Bus, Memory, Inside Computer, SMPS, Motherboard, Ports", "I/O Devices: Keyboard, Mouse, Scanner, OCR, OMR, Barcode Reader, Monitor, Printer, Plotter", "Memory: Primary, Secondary, Cache, Hard Disk, Binary/Octal/Hex Conversions & Arithmetic"] },
                        { "unitNumber": "Part II", "title": "Computing & Word Processing", "topics": ["Languages: Machine, Assembly, High-Level; OS as User Interface", "MS-Word: Editing, Formatting, Tables, Page Settings, Spell Check, Macros, Mail Merge, Equation Editor"] },
                        { "unitNumber": "Part III", "title": "Spreadsheet & Presentation Graphics", "topics": ["Spreadsheet: Worksheets, Cell Formats, Formulas, Cell References, Sorting, Filtering, Charts & Graphs", "PowerPoint: Templates, Views, Slide Formatting, Animation, Slide Shows"] },
                        { "unitNumber": "Part IV", "title": "E-Payment & Emerging Tech", "topics": ["E-Payment: Digital Cash, Smart Cards, UPI, IMPS, Crypto, Digital Signatures", "Emerging Tech: Bluetooth, Cloud Computing, Big Data, Data Mining, Mobile Computing, IoT"] }
                    ],
                    "textbooks": ["Introduction to Computers, Peter Norton.", "Computers Today, D. H. Sanders, McGraw Hill."]
                },
                {
                    "code": "BCA24103",
                    "name": "Programming in C",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Logic Development & Operators", "topics": ["Flowcharts, Algorithms, Pseudocode, Character Set, Keywords, Data Types, Constants, Variables", "Operators: Arithmetic, Unary, Relational, Logical, Assignment, Conditional", "Console I/O: Formatted & Unformatted Input Output"] },
                        { "unitNumber": "Part II", "title": "Control Statements & Storage Classes", "topics": ["Loops: while, do-while, for, nested loops, if-else, switch, break, continue", "Strings & Storage Classes: Automatic, External, Static Variables"] },
                        { "unitNumber": "Part III", "title": "Functions & Arrays", "topics": ["Functions: Definition, Arguments, Call by Value/Reference, Recursion", "Arrays: 1D & Multi-Dimensional Processing"] },
                        { "unitNumber": "Part IV", "title": "Structures, Pointers & File Handling", "topics": ["Structures & Unions: User Defined Types, Pointers to Structures", "Pointers & File Handling: Address-of, Pointer Variables, File Operations, Modes, Pointers"] }
                    ],
                    "textbooks": ["Let us C, Yashvant P Kanetkar, BPB.", "Programming in ANSI C, E. Balagurusamy, TMH."]
                },
                {
                    "code": "BCA24104",
                    "name": "Workshop on Desktop Publishing",
                    "type": "Skill Enhancement",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Design and print Title Page of Magazine/Book",
                        "Prepare multiple flex designs using DTP tools",
                        "Prepare NSS Appreciation Certificates with University/College logos",
                        "Design 5 Business Cards & Envelopes with company logos",
                        "Design Invoices, Newsletters, Invitation Cards, Brochures",
                        "Design college logos as watermark and motivation playcards",
                        "Design flex collages, question papers & 20-page assignment book"
                    ]
                },
                {
                    "code": "BCA24105",
                    "name": "Programming in C Laboratory",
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
                    "code": "BCA24106",
                    "name": "Introduction to Computer & IT Laboratory",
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
                    "code": "AEC24101",
                    "name": "Foundation Course in English-I",
                    "type": "AECC",
                    "category": "Theory",
                    "credits": 2,
                    "hours": 22,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Communication Overview", "topics": ["Meaning, Process, Kinds, Barriers of Communication", "Verbal & Non-Verbal Communication: Kinesics, Paralanguage, Proxemics"] },
                        { "unitNumber": "Part II", "title": "Vocabulary Building", "topics": ["Everyday & Academic Vocabulary Expansion"] },
                        { "unitNumber": "Part III", "title": "Word Formation", "topics": ["Prefix, Suffix and Collocation Usage in Context"] },
                        { "unitNumber": "Part IV", "title": "Reading & Writing", "topics": ["Gears of Reading, Effective Reading Skills, Unseen Comprehension Passages"] }
                    ],
                    "textbooks": ["Technical Communication, Meenakshi Raman, Sangeeta Sharma.", "Essentials of English Grammar & Composition, N.K Aggarwal."]
                },
                {
                    "code": "VAC24101",
                    "name": "Universal Human Values",
                    "type": "Value Added Course",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Value Education & Self Exploration", "topics": ["Process of Value Education, Self Exploration, Basic Human Aspirations"] },
                        { "unitNumber": "Part II", "title": "Self & Body Co-existence", "topics": ["Understanding Human Being as Co-existence of Self (I) and Body"] },
                        { "unitNumber": "Part III", "title": "Harmony in Self & Body", "topics": ["Understanding Harmony in Self and Body, Sanyama & Svasthya"] },
                        { "unitNumber": "Part IV", "title": "Family, Society & Nature Harmony", "topics": ["Harmony in Family & Society, Holistic Perception of Harmony in Existence"] }
                    ],
                    "textbooks": ["A Foundation Course in Human Values and Professional Ethics, R.R. Gaur, R. Sangal, G.P. Bagaria."]
                }
            ]
        },
        {
            "sem": 2,
            "title": "Semester 2",
            "totalCredits": 21,
            "totalMarks": 900,
            "subjects": [
                {
                    "code": "BCA24201",
                    "name": "Fundamental of Statistics",
                    "type": "Multidisciplinary",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Statistics & Collection of Data", "topics": ["Origin, Scope, Functions, Uses, Limitations & Distrust of Statistics", "Primary & Secondary Data Collection Methods, Statistical Errors, Rounding Off"] },
                        { "unitNumber": "Unit II", "title": "Classification & Data Presentation", "topics": ["Frequency Distribution, Tabular Presentation Rules & Types", "Diagrammatic & Graphical Presentation: Histograms, Polygons, Ogive Curves"] },
                        { "unitNumber": "Unit III", "title": "Measures of Central Tendency", "topics": ["Arithmetic Mean, Median, Mode, Harmonic Mean: Calculation, Merits & Demerits"] },
                        { "unitNumber": "Unit IV", "title": "Measures of Dispersion", "topics": ["Range, Standard Deviation, Mean Deviation, Coefficient of Variation"] }
                    ],
                    "textbooks": ["Statistics and Data Analysis, A. Abebe, J. Daniels, J.W. McKean.", "Introductory Statistics, Weiss, N.A."]
                },
                {
                    "code": "BCA24202",
                    "name": "Computer System Architecture",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Logic Gates & Boolean Algebra", "topics": ["Basic & Universal Gates, Boolean Algebra Simplification, SOP/POS, K-Maps"] },
                        { "unitNumber": "Part II", "title": "Combinational Logic Circuits", "topics": ["Half/Full Adders & Subtractors, Parallel Binary Adder, MUX/DEMUX, Encoders & Decoders"] },
                        { "unitNumber": "Part III", "title": "Sequential Logic Circuits", "topics": ["Latches, RS, JK, Master-Slave JK, D, T Flip-Flops, Race Around Condition"] },
                        { "unitNumber": "Part IV", "title": "Computer Organization & Bus System", "topics": ["Von Neumann & Harvard Architectures, RISC/CISC, Instruction Formats, 16-Bit Common Bus System"] }
                    ],
                    "textbooks": ["Computer Organization and Architecture, Stallings, 8th Ed.", "Digital Fundamentals, Floyd, 9th Ed."]
                },
                {
                    "code": "BCA24203",
                    "name": "Object Oriented Programming using C++",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "OOP Principles", "topics": ["OOP Features, Procedure vs OOP, C++ Program Structure & Compilation"] },
                        { "unitNumber": "Part II", "title": "Classes, Objects & Constructors", "topics": ["Class Definition, Access Specifiers, Array of Objects", "Constructors: Default, Parameterized, Copy, Destructors"] },
                        { "unitNumber": "Part III", "title": "Inheritance & Operator Overloading", "topics": ["Single, Multiple, Multilevel, Hierarchical, Hybrid Inheritance", "Unary & Binary Operator Overloading Rules"] },
                        { "unitNumber": "Part IV", "title": "Polymorphism & File Handling", "topics": ["Early vs Late Binding, Virtual Functions, Abstract Classes, File I/O Streams"] }
                    ],
                    "textbooks": ["Object Oriented Programming with C++, E. Balagurusamy.", "Object Oriented Programming in Turbo C++, Robert Lafore."]
                },
                {
                    "code": "BCA24204",
                    "name": "Object Oriented Programming using C++ Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Swapping Integers using Reference Variables, Largest of 3 Numbers",
                        "Bank Account Class with Deposit/Withdrawal & Array of Objects",
                        "Function Overloading for Triangle Area Calculation",
                        "Inheritance: Publication Class (Book/Tape) & Student/Exam/Result",
                        "Unary ++ & Binary + Operator Overloading, Virtual Functions, Abstract Classes, File I/O"
                    ]
                },
                {
                    "code": "BCA24205",
                    "name": "Fundamental of Statistics Laboratory",
                    "type": "Multidisciplinary Lab",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Data Sorting & Max/Min Market Data in Excel",
                        "Student Strength Tabular & Graphical Representation",
                        "Frequency Distributions (Histogram, Polygon, Ogive Curves)",
                        "Median, Mode & Dispersion (Range, Standard Deviation) in Spreadsheet"
                    ]
                },
                {
                    "code": "BCA24206",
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
                    "code": "VAC24201",
                    "name": "Environmental Studies & Sustainability",
                    "type": "Value Added Course",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Multidisciplinary Nature & Climate Change", "topics": ["Scope, Importance, IT Role in Environment Protection", "Climate Change: Causes, Adaptation, Mitigation, Dolphin Survival Case Study, IPCC Laws"] },
                        { "unitNumber": "Part II", "title": "Ecosystems", "topics": ["Structure, Energy Flow, Food Chains, Food Webs, Ecological Pyramids"] },
                        { "unitNumber": "Part III", "title": "Biodiversity & Pollution", "topics": ["Hotspots, Threats & Conservation of Biodiversity, Air/Water/Soil/Noise Pollution & Waste Management"] },
                        { "unitNumber": "Part IV", "title": "Social Issues & Disaster Management", "topics": ["Global Warming, Ozone Depletion, Acid Rain, Wildlife & Forest Acts, Disaster Management (Floods, Earthquakes)"] }
                    ],
                    "textbooks": ["Environmental Studies, S.M. Saxena.", "Environmental Sciences, Jaswinder Kaur."]
                },
                {
                    "code": "BCA24207",
                    "name": "Designing Lab Photoshop",
                    "type": "Skill Enhancement",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Simple text effects & Image restoration",
                        "Image manipulation in Photoshop & Movie poster concept",
                        "Creating story board & Digital scenery creation",
                        "UI Design for smart phones & Website layout creation",
                        "Set extension in Photoshop & Digital Matte painting"
                    ]
                },
                {
                    "code": "AEC24201",
                    "name": "Foundation Course in English-II",
                    "type": "AECC",
                    "category": "Theory",
                    "credits": 2,
                    "hours": 22,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Effective Listening Skills", "topics": ["Listening vs Hearing, Types & Barriers of Listening"] },
                        { "unitNumber": "Part II", "title": "Essentials of Grammar & Condensation", "topics": ["Parts of Speech, Subject-Verb Agreement, Precis Writing Principles & Practice"] },
                        { "unitNumber": "Part III", "title": "Vocabulary Building", "topics": ["Idioms, One-word Substitution, Homonyms, Homophones"] },
                        { "unitNumber": "Part IV", "title": "Business Letters & Literary Texts", "topics": ["Layout & Types of Business Letters, Tagore's 'Where the Mind is without Fear' & E.V. Lucas 'School for Sympathy'"] }
                    ],
                    "textbooks": ["Technical Communication, Meenakshi Raman, Sangeeta Sharma.", "Communication Skills, Sanjay Kumar, Pushp Lata, Oxford."]
                }
            ]
        },
        {
            "sem": 3,
            "title": "Semester 3",
            "totalCredits": 20,
            "totalMarks": 800,
            "subjects": [
                {
                    "code": "BCA24301",
                    "name": "Computer Networks",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Network Types & Switching", "topics": ["LAN, MAN, WAN, Topologies (Bus, Star, Ring, Mesh, Tree, Hybrid), Wired Media, Circuit/Message/Packet Switching"] },
                        { "unitNumber": "Unit II", "title": "Data Communication & Routing", "topics": ["Digital/Analog Transmission, Modems, MAC Sublayer (CSMA/CD/CA, IEEE 802.3/4/5)", "Network Layer: Routing Algorithms, Congestion Control (Leaky/Token Bucket), Reference Models (OSI vs TCP/IP)"] },
                        { "unitNumber": "Unit III", "title": "Data Link & Transport Layers", "topics": ["Framing, Error & Flow Control, SLIP/PPP, Transport Layer Protocol Elements (TCP/UDP)"] },
                        { "unitNumber": "Unit IV", "title": "Upper Layers & Cryptography", "topics": ["Session RPC, Presentation Cryptography & Data Compression, Application Layer (WWW, DNS, Email, FTP, HTTP)"] }
                    ],
                    "textbooks": ["Computer Networks, Andrew Tanenbaum, 5th Ed.", "Data Communication and Networking, Behrouz A. Forouzan."]
                },
                {
                    "code": "BCA24302",
                    "name": "Data Structures",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Arrays, Pointers & Recursion", "topics": ["Algorithm Analysis, Complexity, Data Structures Classification, 1D & Multi-D Arrays, Pointers, Strings"] },
                        { "unitNumber": "Unit II", "title": "Stacks & Queues", "topics": ["Stack Operations, Multiple Stack, Infix to Postfix, Circular Queue, Deque, Priority Queue"] },
                        { "unitNumber": "Unit III", "title": "Linked Lists & Trees", "topics": ["Singly, Doubly, Circular Linked Lists, Binary Trees, BST, AVL Trees, B-Trees"] },
                        { "unitNumber": "Unit IV", "title": "Graphs, Searching, Sorting & Hashing", "topics": ["Graph Traversals (BFS, DFS), Shortest Path, Searching & Sorting (Quick, Merge, Bubble, Selection), Hashing & Collisions"] }
                    ],
                    "textbooks": ["Data Structures and Algorithms Implementation through C, Brijesh Bakariya.", "Data Structures and Program Design in C, Kruse R.L."]
                },
                {
                    "code": "BCA24303",
                    "name": "Web Designing",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Internet Basics", "topics": ["Client IP, Domains, Web Server/Browser, HTML Singular & Paired Tags"] },
                        { "unitNumber": "Unit II", "title": "HTML Formatting, Lists & Graphics", "topics": ["Text Formatting, Headings, Color Coding, Unordered/Ordered Lists, Adding Images & Alignment"] },
                        { "unitNumber": "Unit III", "title": "Frames, Links, Tables & Forms", "topics": ["Framesets, DHTML & CSS, Hyperlinks, Tables (Colspan/Rowspan), Form Controls (Inputs, Radio, Checkbox, Select)"] },
                        { "unitNumber": "Unit IV", "title": "JavaScript Fundamentals", "topics": ["Variables, Operators, Loops, Functions, Objects, Events, String/Array Methods, Math, JSON"] }
                    ],
                    "textbooks": ["Internet for Everyone, Alexis Leon.", "Fundamentals of Internet and WWW, Greenlaw & Heppe."]
                },
                {
                    "code": "BCA24304",
                    "name": "Computer Networks Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "labExperiments": [
                        "LAN Adapters, Hubs, Switches, Routers Hardware Overview",
                        "Resource Sharing (Files, Printers) Configuration",
                        "TCP/IP Configuration in Windows & Linux",
                        "Straight & Cross Cable Preparation with Crimping Tools",
                        "FTP Server/Client & Proxy Configuration, Ping & Ipconfig Debugging"
                    ]
                },
                {
                    "code": "BCA24305",
                    "name": "Data Structures Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "labExperiments": [
                        "1D Array Operations (Insertion, Deletion, Traversal, Merging)",
                        "Matrix Addition, Subtraction & Multiplication",
                        "String Operations & Recursion",
                        "Stack & Queue Implementation (Array & Pointers)",
                        "Singly/Doubly Linked Lists & BST, Graph BFS/DFS Traversals, Sorting Algorithms"
                    ]
                },
                {
                    "code": "BCA24306",
                    "name": "Web Designing Laboratory",
                    "type": "Skill Enhancement Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Basic HTML Page & Index Page Design",
                        "College Letterhead & Bio-Data Creation",
                        "Audio & Video Embedding & Internal Hyperlinks",
                        "Department Timetable & Multi-Pane Frame Layouts",
                        "JavaScript Login & Registration Form Validation Project"
                    ]
                },
                {
                    "code": "BCA24307",
                    "name": "Introduction to Artificial Intelligence",
                    "type": "Value Added Course",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "AI & Intelligent Agents", "topics": ["Definition of AI, Rational Agents, Agent Structure, Knowledge-Based Problem Solving Agents"] },
                        { "unitNumber": "Unit II", "title": "Advanced Search Techniques", "topics": ["Uninformed Search (DFS, BFS, Iterative Deepening), Informed Search (Best-First, A*, AO*)", "Adversarial Search (Minimax, Alpha-Beta Pruning, CSP Backtracking)"] },
                        { "unitNumber": "Unit III", "title": "Logical Reasoning & Uncertainty", "topics": ["Propositional & First-Order Predicate Logic, Unification, Forward/Backward Chaining, Resolution"] },
                        { "unitNumber": "Unit IV", "title": "AI Domains & Applications", "topics": ["Machine Learning, Computer Vision, Robotics, NLP, Deep Neural Networks, Expert Systems Architecture"] }
                    ],
                    "textbooks": ["Artificial Intelligence: A Modern Approach, Russel & Norvig.", "Artificial Intelligence, Elaine Rich, Kevin Knight."]
                },
                {
                    "code": "BCA24308",
                    "name": "Software Engineering",
                    "type": "Professional Elective-I",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Nature of Software & Models", "topics": ["Prescriptive & Specialized Process Models, Unified Process"] },
                        { "unitNumber": "Unit II", "title": "System Analyst & SRS", "topics": ["SRS Properties, Functional & Non-Functional Requirements, Decision Trees/Tables, Cost Estimation"] },
                        { "unitNumber": "Unit III", "title": "Software Design Activities", "topics": ["Cohesion & Coupling, Structured Analysis, Function vs Object-Oriented Design"] },
                        { "unitNumber": "Unit IV", "title": "Testing & Software Metrics", "topics": ["Unit, Integration, System Testing, Maintenance, Software Measurement & Metrics"] }
                    ],
                    "textbooks": ["Software Engineering: A Practitioner's Approach, Pressman, 7th Ed.", "An Integrated Approach to Software Engineering, Pankaj Jalote."]
                },
                {
                    "code": "BCA24309",
                    "name": "Data Security and Privacy",
                    "type": "Professional Elective-I",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Symmetric Ciphers", "topics": ["Security Goals, Cryptographic Attacks, Substitution & Transposition Ciphers, Stream & Block Ciphers"] },
                        { "unitNumber": "Unit II", "title": "DES, AES & RSA", "topics": ["DES & AES Architecture, Asymmetric RSA Cryptosystem, Digital Signatures & Data Hiding in Text"] },
                        { "unitNumber": "Unit III", "title": "Data Hiding in Images", "topics": ["LSB Encoding, BPCS Steganography, Spread Spectrum & Quantization Watermarking, Tamper Detection"] },
                        { "unitNumber": "Unit IV", "title": "Privacy & Legal Issues", "topics": ["Privacy Concepts, Web & Email Security, Legal & Ethical Issues in Computer Security, Computer Crime"] }
                    ],
                    "textbooks": ["Cryptography and Network Security, Behrouz A. Forouzan.", "Data Privacy and Security, Salomon David."]
                }
            ]
        },
        {
            "sem": 4,
            "title": "Semester 4",
            "totalCredits": 20,
            "totalMarks": 800,
            "subjects": [
                {
                    "code": "BCA24401",
                    "name": "Programming in Python",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Python Overview & Input/Output", "topics": ["Features, History, Path Setup, Interactive Help, Data Types, Conversions, Operators & Expressions"] },
                        { "unitNumber": "Unit II", "title": "Control Structures & Data Types", "topics": ["Loops, Decision Statements, Lists, Tuples, Sets, Dictionaries, String Methods"] },
                        { "unitNumber": "Unit III", "title": "Functions & Modules", "topics": ["User Defined Functions, Recursion, Modules Creation & Path Searching, Python Packages"] },
                        { "unitNumber": "Unit IV", "title": "Exceptions, File Management & OOPS", "topics": ["Built-in & User Exceptions, File Read/Write Operations, Classes, Objects & Garbage Collection"] }
                    ],
                    "textbooks": ["Programming in Python, Pooja Sharma, BPB.", "Core Python Programming, R. Nageswara Rao."]
                },
                {
                    "code": "BCA24402",
                    "name": "Database Management Systems",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "DBMS Architecture & Models", "topics": ["3-Level Architecture, Hierarchical, Network & Relational Models, ER Diagrams"] },
                        { "unitNumber": "Unit II", "title": "Relational Algebra, SQL & PL/SQL", "topics": ["SQL DDL/DML/DCL, PL/SQL Cursors, Procedures, Stored Functions & Triggers"] },
                        { "unitNumber": "Unit III", "title": "Normalization", "topics": ["1NF, 2NF, 3NF, BCNF, 4NF, 5NF, DKNF Dependencies"] },
                        { "unitNumber": "Unit IV", "title": "Recovery & Distributed DB", "topics": ["Database Concurrency Control, Security, Integrity, Distributed Database Architecture"] }
                    ],
                    "textbooks": ["An Introduction to Database System, Bipin C. Desai.", "Database System Concepts, Silberschatz, Korth, Sudarshan."]
                },
                {
                    "code": "BCA24403",
                    "name": "Operating Systems",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Fundamentals & Process Management", "topics": ["OS Functions, Kernel/Shell, PCB, Schedulers, Process Synchronization", "CPU Scheduling: FCFS, SJF, Round-Robin, Multilevel Queue"] },
                        { "unitNumber": "Unit II", "title": "Memory Management", "topics": ["Paging, Segmentation, Virtual Memory, Demand Paging, Page Replacement"] },
                        { "unitNumber": "Unit III", "title": "I/O & File Management", "topics": ["Device Drivers, Disk Storage, Directory Structures, Remote File Systems"] },
                        { "unitNumber": "Unit IV", "title": "Advanced OS & Linux Case Study", "topics": ["Distributed, Multiprocessor, Real-Time OS, Linux Case Study"] }
                    ],
                    "textbooks": ["Operating System Principles, Silberschatz & Galvin.", "Principles of Operating System, Naresh Chauhan."]
                },
                {
                    "code": "BCA24404",
                    "name": "Programming in Python Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Arithmetic, 2D/3D Shape Calculations, Quadratic Roots",
                        "Loops, Multiplication Tables, Fibonacci Series, Factorials, Prime Numbers",
                        "Matrix Transpose & Operations, String Vowels & Palindromes",
                        "Dictionary Operations, User Defined Functions & Modules",
                        "Rectangle/Circle Classes & Text File Operations"
                    ]
                },
                {
                    "code": "BCA24405",
                    "name": "Database Management Systems Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "labExperiments": [
                        "DDL, DML, DCL Commands (CREATE, ALTER, DROP, INSERT, UPDATE, DELETE)",
                        "Nested Queries, Aggregate Functions & Order By",
                        "Library Schema SQL Queries & Views Creation",
                        "Order Database SQL Queries & UNION Operations",
                        "PL/SQL Blocks: Loops, Triggers, Rowcount & Doctor Salary Updates"
                    ]
                },
                {
                    "code": "BCA24406",
                    "name": "Operating Systems Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Windows & Linux OS Installation & Dual Booting",
                        "CPU Scheduling Simulation (FCFS, SJF, Round-Robin)",
                        "Vi Editor Commands & Shell Commands",
                        "Shell Scripting: Variables, I/O, Arithmetic & Control Statements (if, while, for)"
                    ]
                },
                {
                    "code": "BCA24407",
                    "name": "Design Thinking and Innovation",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 2,
                    "hours": 22,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Basics of Design Thinking", "topics": ["Innovation Concept, Creative Thinking, AirBnB/Apple Success Stories, 4 Stages of Design Thinking"] },
                        { "unitNumber": "Unit II", "title": "Empathy & Defining Problems", "topics": ["Role of Empathy, Observing Information, Wicked Problems Identification & Impact"] },
                        { "unitNumber": "Unit III", "title": "Ideate, Prototype & Implement", "topics": ["Brainstorming Templates, Customer Experience Mapping, Rapid Prototyping Methods"] },
                        { "unitNumber": "Unit IV", "title": "Feedback, Re-Design & Re-Create", "topics": ["Feedback Loop, UX Ergonomic Challenges, Final Concept Testing & Presentation"] }
                    ],
                    "textbooks": ["Developing Thinking Skills, E Balaguruswamy.", "Change by Design, Tim Brown."]
                },
                {
                    "code": "BCA24408",
                    "name": "Cloud Computing",
                    "type": "Professional Elective-II",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Computing Paradigms & Virtualization", "topics": ["Grid, Cluster & Cloud Computing, Delivery Models, 7-Step Migration Model, Hypervisors (Xen, VMware, Hyper-V)"] },
                        { "unitNumber": "Unit II", "title": "Capacity Planning", "topics": ["Elasticity vs Scalability, Baseline Measurements, Load Testing, Server Types, Network Capacity"] },
                        { "unitNumber": "Unit III", "title": "SLA Management", "topics": ["SLO Management, SLA Life Cycle, Automated Policy-Based Management"] },
                        { "unitNumber": "Unit IV", "title": "Cloud Security & Industry Platforms", "topics": ["Brokered Cloud Storage Access, Encryption, AWS, Google AppEngine & Microsoft Azure Concepts"] }
                    ],
                    "textbooks": ["Mastering Cloud Computing, Rajkumar Buyya.", "Cloud Computing Bible, Barrie Sosinsky."]
                },
                {
                    "code": "BCA24409",
                    "name": "Introduction to Biometrics",
                    "type": "Professional Elective-II",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Biometric Concepts & Fingerprint/Face/Iris", "topics": ["Biometric System Errors, Architectures, Fingerprint, Facial Scan & Iris Scan Technical Descriptions"] },
                        { "unitNumber": "Unit II", "title": "Multi-Biometrics", "topics": ["Unimodal vs Multimodal Systems, Operational Modes, Levels of Fusion"] },
                        { "unitNumber": "Unit III", "title": "Signature & Keystroke Dynamics", "topics": ["Signature & Handwriting Classification, Keystroke Dynamics, Voice Acquisition & Feature Extraction"] },
                        { "unitNumber": "Unit IV", "title": "Biometric System Design & Databases", "topics": ["Pattern Recognition, Privacy Protection, Standardization, Biometric Database Security"] }
                    ],
                    "textbooks": ["Biometrics: Concepts and Applications, GR Sinha, Sandeep B. Patil.", "Guide to Biometrics, Ruud M. Bolle."]
                }
            ]
        },
        {
            "sem": 5,
            "title": "Semester 5",
            "totalCredits": 20,
            "totalMarks": 900,
            "subjects": [
                {
                    "code": "BCA24501",
                    "name": "Information Security",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Security Problems & Cryptography", "topics": ["Computer Criminals, Defense Methods, Substitution & Transposition Ciphers, DES, AES & RSA Algorithms, Digital Signatures"] },
                        { "unitNumber": "Unit II", "title": "Program Security & OS Protection", "topics": ["Non-malicious Errors, Viruses & Targeted Malicious Code, Memory & File Protection Mechanisms"] },
                        { "unitNumber": "Unit III", "title": "Trusted OS & Database/Network Security", "topics": ["Trusted OS Design, Multilevel Database Security, Firewalls, IDS, Secure E-Mail"] },
                        { "unitNumber": "Unit IV", "title": "Administering Security & Legal Issues", "topics": ["Risk Analysis, Security Policies, Information Law, Employee/Employer Rights, Corporate Security Case Studies"] }
                    ],
                    "textbooks": ["Security in Computing, Charles P. Pfleeger.", "The Basics of Information Security, Jason Andress."]
                },
                {
                    "code": "BCA24502",
                    "name": "Information Security Laboratory",
                    "type": "Skill Enhancement Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "DoS, Sniffing & Spoofing Attacks Analysis",
                        "Viruses, Trojans & Web Password Capturing Techniques",
                        "Honey Pot Anti-Intrusion & IP Authentication",
                        "S-DES, RSA & RC4 Encryption Implementation",
                        "Network Security, Ethical Hacking & Security Policies Exercises"
                    ]
                },
                {
                    "code": "BCA24503",
                    "name": "Programming in JAVA",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Java Fundamentals & Essentials", "topics": ["Java Features, API, Primitive Data Types, String Class, Operators, Control Statements (if, switch, loops)"] },
                        { "unitNumber": "Unit II", "title": "Classes, Objects & Inheritance", "topics": ["Constructors, Static Members, Garbage Collection, Method Overriding, Polymorphism, Abstract Classes"] },
                        { "unitNumber": "Unit III", "title": "Arrays, Interfaces, Packages & Exceptions", "topics": ["Single & Multi-D Arrays, Interfaces, Packages Creation, Try-Catch Exception Handling"] },
                        { "unitNumber": "Unit IV", "title": "Multithreading, Applets & I/O Streams", "topics": ["Thread Life Cycle & Synchronization, Applet Life Cycle, Byte & Character I/O Streams"] }
                    ],
                    "textbooks": ["Programming with Java A Primer, E. Balagurusamy.", "Java: The Complete Reference, Herbert Schildt."]
                },
                {
                    "code": "BCA24504",
                    "name": "Programming in JAVA Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Arithmetic, Area Calculations, Unit Conversions in Java",
                        "Quadratic Equation, Weekday Generator & Average Calculations",
                        "Single/Multi-D Array Sorting & String Operations",
                        "Divide by Zero & Array Index Out of Bounds Exception Handling",
                        "Multithreading, Inheritance, Interfaces, Packages & File Read/Write"
                    ]
                },
                {
                    "code": "BCA24506",
                    "name": "Web Programming-I",
                    "type": "Elective-III (Full Stack)",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "PHP Fundamentals & Control Statements", "topics": ["Server-Side Scripting, PHP Syntax, Variables, Scope, Control Statements, User Defined Functions"] },
                        { "unitNumber": "Unit II", "title": "Web Interaction & Sessions", "topics": ["Embedding PHP into HTML, Form Handling (GET/POST), Cookie & Session Management"] },
                        { "unitNumber": "Unit III", "title": "Data Handling in PHP", "topics": ["Indexed, Associative & Multi-D Arrays, Array Functions, String Manipulation, File Operations & Uploads"] },
                        { "unitNumber": "Unit IV", "title": "Backend Dev & Database Integration", "topics": ["Server-Side Architecture, Express.js Routing, MySQL Connection, DML CRUD Operations, JSON & REST APIs"] }
                    ],
                    "textbooks": ["PHP & MySQL Web Development, Luke Welling, Laura Thomson.", "Learning PHP, MySQL & JavaScript, Robin Nixon."]
                },
                {
                    "code": "BCA24507",
                    "name": "Web Programming-I Laboratory",
                    "type": "Elective-III Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Arithmetic & Geometry Formulas in PHP",
                        "Natural Numbers Sum, Fibonacci Series, Factorials, Student Marks & Grades",
                        "Matrix Operations, Vowels Counting & String Palindromes",
                        "Session-Based Login System & Profile Page Navigation",
                        "File Upload/Download Scripts & MySQL Registration Form Project"
                    ]
                },
                {
                    "code": "BCA24508",
                    "name": "Introduction to Machine Learning",
                    "type": "Elective-III (Data Science)",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "ML Overview & Regression", "topics": ["Machine Learning Categories, Process Flow, Linear & Logistic Regression"] },
                        { "unitNumber": "Unit II", "title": "Supervised Learning", "topics": ["Decision Trees, Induction Algorithm, Confusion Matrix, Random Forest Classifier"] },
                        { "unitNumber": "Unit III", "title": "Naïve Bayes & SVM", "topics": ["Naïve Bayes Classifier, Support Vector Machines (SVM), Hyperparameter Optimization (Grid vs Random Search)"] },
                        { "unitNumber": "Unit IV", "title": "Clustering & Reinforcement Learning", "topics": ["K-Means, C-Means, Hierarchical Clustering, Reinforcement Learning Elements, MDP, Q-Learning"] }
                    ],
                    "textbooks": ["Pattern Recognition and Machine Learning, Christopher M. Bishop.", "Introduction to Machine Learning, Ethem Alpaydin."]
                },
                {
                    "code": "BCA24509",
                    "name": "Introduction to Machine Learning Laboratory",
                    "type": "Elective-III Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "CSV Numeric Data Basic Operations",
                        "Decision Tree & Random Forest Implementation",
                        "Naïve Bayes Classifier Accuracy & Precision Evaluation",
                        "Heart Patient Diagnosis Bayesian Network Model",
                        "k-NN Iris Dataset Classification, K-Means Clustering & SVM Implementation"
                    ]
                },
                {
                    "code": "BCA24512",
                    "name": "Digital Marketing",
                    "type": "Elective-IV (Full Stack)",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Digital Marketing & SMM", "topics": ["Inbound vs Outbound Marketing, POEM Model, Email Marketing Newsletters, Facebook/LinkedIn/Twitter/Instagram Marketing"] },
                        { "unitNumber": "Unit II", "title": "Search Engine Optimization (SEO)", "topics": ["On-Page vs Off-Page SEO, Keyword Research, HTML Basics for SEO, Page Rank Technology"] },
                        { "unitNumber": "Unit III", "title": "Content Strategy & Web Presence", "topics": ["Content Marketing Blocks, Keyword Analysis Tools, Driving Online Web Traffic, Blogging Strategy"] },
                        { "unitNumber": "Unit IV", "title": "Online Ads & Web Analytics", "topics": ["PPC Model (CPC, CPM, CTR), Mobile SMS Marketing, On-site & Off-site Web Analytics"] }
                    ],
                    "textbooks": ["Fundamentals of Digital Marketing, Puneet Singh Bhatia.", "Digital Marketing, Vandana Ahuja."]
                },
                {
                    "code": "BCA24513",
                    "name": "Digital Marketing Laboratory",
                    "type": "Elective-IV Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Display Advertising & Ecommerce Marketing Exploration",
                        "Facebook, LinkedIn, Twitter, Instagram Lead Generation Posts",
                        "Google AdWords & Google Analytics Traffic Tracking",
                        "Website SWOT Analysis & SEO Keyword Optimization",
                        "YouTube Channel Management & Blogging Strategy"
                    ]
                },
                {
                    "code": "BCA24505",
                    "name": "Minor Project",
                    "type": "Skill Enhancement",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Requirement Gathering & SRS Document",
                        "UML Diagrams & Database Schema Design",
                        "Full Stack Development / Machine Learning Module Implementation",
                        "Project Testing, Documentation & Final Viva"
                    ]
                }
            ]
        },
        {
            "sem": 6,
            "title": "Semester 6",
            "totalCredits": 20,
            "totalMarks": 800,
            "subjects": [
                {
                    "code": "BCA24601",
                    "name": "Cyber Law & IPR",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Cyber Law & Jurisdiction", "topics": ["Cyber Jurisprudence, Minimum Contacts Theory, Sliding Scale Theory, IT Act 2000 Jurisdiction"] },
                        { "unitNumber": "Unit II", "title": "Cyber Crimes & Privacy", "topics": ["Hacking, Forgery, Stalking, Pornography, Terror, Online Privacy & Data Protection"] },
                        { "unitNumber": "Unit III", "title": "Intellectual Property Rights", "topics": ["IPR in India & Abroad, Open Source Software, Patents Protection & Granting"] },
                        { "unitNumber": "Unit IV", "title": "Copyrights & Trademarks", "topics": ["Copyright Scope & Duration, Related Rights vs Copyright, Trademarks Protection & Registration"] }
                    ],
                    "textbooks": ["Cyber Law, Anirudh Rastogi.", "Information Technology Law and Practice, Vakul Sharma."]
                },
                {
                    "code": "BCA24602",
                    "name": "Cyber Law & IPR Laboratory",
                    "type": "Skill Enhancement Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "IT Act 2000 Jurisdictional Case Studies",
                        "Digital Signatures Electronic Record Authentication",
                        "Patent System Impact & Granting Process Study",
                        "Copyright vs Related Rights Comparison",
                        "Trademark Sign Selection & Registration Process"
                    ]
                },
                {
                    "code": "BCA24603",
                    "name": "Software Testing & Quality Assurance",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Software Testing Fundamentals", "topics": ["Bug Definition, Tester Role, Testing Axioms & Terms"] },
                        { "unitNumber": "Unit II", "title": "Black Box & White Box Testing", "topics": ["Static & Dynamic Black Box, Static & Dynamic White Box, Configuration & GUI Testing"] },
                        { "unitNumber": "Unit III", "title": "Web Site Testing", "topics": ["Web Page Testing Fundamentals, Gray Box Testing, Compatibility Testing"] },
                        { "unitNumber": "Unit IV", "title": "Testing Tools & SQA Metrics", "topics": ["Automation Testing, Bug Life Cycle, SQA Metrics, CMM & ISO 9000 Standards"] }
                    ],
                    "textbooks": ["Software Testing: Principles and Practices, Naresh Chauhan.", "Software Testing, Ron Patton."]
                },
                {
                    "code": "BCA24605",
                    "name": "Android Programming",
                    "type": "Elective-V (Full Stack)",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Android Overview & Environment", "topics": ["Characteristics of Mobile Apps, Android Architecture, UI Design, Application Data Management"] },
                        { "unitNumber": "Unit II", "title": "Cloud & Hardware Integration", "topics": ["Cloud Services Integration, Sensors, Networking in Mobile Apps"] },
                        { "unitNumber": "Unit III", "title": "Enterprise & Mobile Software Engg", "topics": ["Scalability, Performance, Security, Mobile App Testing Methodologies"] },
                        { "unitNumber": "Unit IV", "title": "Android Project Directory Structure", "topics": ["Resources Folders, Values Folder, Android XML Layouts"] }
                    ],
                    "textbooks": ["Android Studio Application Development, Belen Cruz.", "Android for Programmers, Deitel & Deitel."]
                },
                {
                    "code": "BCA24606",
                    "name": "Android Programming Laboratory",
                    "type": "Elective-V Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Java & Android SDK Setup",
                        "UI Controls: Text Boxes, Buttons, Radio Buttons, Checkboxes",
                        "Intents, Intent Filters, Activities, Services & Action Bar",
                        "Media Player, Content Providers & Camera Access",
                        "Location Services, Hardware Sensors & Animations Applications"
                    ]
                },
                {
                    "code": "BCA24613",
                    "name": "Web Programming-II",
                    "type": "Elective-VI (Full Stack)",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "Full-Stack JS & Node.js Back-End", "topics": ["Node.js Setup, npm, REPL, Async/Await, Express.js Server, Routing, RESTful API Design, MongoDB Connection"] },
                        { "unitNumber": "Unit II", "title": "Front-End with React.js", "topics": ["JSX Syntax, Virtual DOM, Components, Props & State, React Router, Controlled Forms, useState & useEffect Hooks"] },
                        { "unitNumber": "Unit III", "title": "React Node Integration & AJAX/XML", "topics": ["CORS, JWT Authentication, AJAX in Web, XML Basics, Bootstrap Components"] },
                        { "unitNumber": "Unit IV", "title": "Flutter & Dart", "topics": ["Cross-Platform Dev Overview, Flutter SDK Setup, Dart Language Basics & OOP Concepts"] }
                    ],
                    "textbooks": ["Web Development with Node and Express, Ethan Brown.", "Flutter in Action, Eric Windmill."]
                },
                {
                    "code": "BCA24614",
                    "name": "Web Programming-II Laboratory",
                    "type": "Elective-VI Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Node.js REST API Building & MongoDB Postman Testing",
                        "React App Creation (Weather App / Movie Search)",
                        "React Router Multi-Page Navigation & Public API Consumption",
                        "Full-Stack Mini Project (Blog System / Notes App)",
                        "Flutter Environment Setup & Student Attendance App Prototype"
                    ]
                },
                {
                    "code": "BCA24615",
                    "name": "Prompt Engineering",
                    "type": "Elective-VI (AIML)",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Unit I", "title": "LLMs & Prompting Principles", "topics": ["Large Language Models Evolution, 5 Principles of Prompting, Defining Personality in Prompts"] },
                        { "unitNumber": "Unit II", "title": "Text Generation Practices", "topics": ["List Generation, ELI5, Role Prompting, Text Style Unbundling"] },
                        { "unitNumber": "Unit III", "title": "AI Content & Diffusion Models", "topics": ["Copywriting, Social Media & Video Scripts, DALL-E, Midjourney, Stable Diffusion, Negative Prompts"] },
                        { "unitNumber": "Unit IV", "title": "Building AI Applications", "topics": ["AI Blog Writing, Topic Research, Outline Generation, User Interface, Ethical Considerations"] }
                    ],
                    "textbooks": ["Artificial Intelligence Basics, Tom Taulli.", "Deep Learning, Ian Goodfellow."]
                },
                {
                    "code": "BCA24616",
                    "name": "Prompt Engineering Laboratory",
                    "type": "Elective-VI Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "ChatGPT & Google Gemini Text Generation Exploration",
                        "Role Prompting, Few-Shot Prompting & Structured Prompts",
                        "Blogs, Emails & Social Media Content Generation",
                        "DALL-E & Stable Diffusion Image Generation Prompts",
                        "AI Chatbot & Content Generator Mini Project"
                    ]
                },
                {
                    "code": "BCA24604",
                    "name": "Major Project",
                    "type": "Skill Enhancement",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Problem Formulation & System Architecture",
                        "Database Design & API Development",
                        "Front-End Integration & User Experience Polish",
                        "Comprehensive System Testing & Performance Metrics",
                        "Project Report Submission & External Viva Defense"
                    ]
                }
            ]
        }
    ]
}

# Read current syllabusData.js
with open("c:/Users/harsh/Desktop/AgcSyllabus/syllabusData.js", "r", encoding="utf-8") as f:
    text = f.read()

import re
mca_2025_match = re.search(r'\{\s*id:\s*"mca-2025".*?\n    \},', text, re.DOTALL)
mca_2021_match = re.search(r'\{\s*id:\s*"mca-2021".*?\n    \}', text, re.DOTALL)
bca_2021_match = re.search(r'\{\s*"id":\s*"bca-2021".*?\n    \},', text, re.DOTALL)

mca_2025_str = mca_2025_match.group(0) if mca_2025_match else ""
mca_2021_str = mca_2021_match.group(0) if mca_2021_match else ""
bca_2021_str = bca_2021_match.group(0) if bca_2021_match else ""

bca_2024_str = json.dumps(bca_2024, indent=6)

new_content = f"""/**
 * AGC Syllabus Hub Data Source
 * Amritsar Group of Colleges (AGC) & IKGPTU
 * Bachelor of Computer Applications (BCA Batch 2024 & 2021) & Master of Computer Applications (MCA Batch 2025 & 2021)
 */

const SYLLABUS_DATA = {{
  university: "I. K. Gujral Punjab Technical University Jalandhar",
  college: "Amritsar Group of Colleges (AGC Syllabus Hub)",
  courses: [
{bca_2024_str},
{bca_2021_str}
{mca_2025_str}
{mca_2021_str}
  ]
}};
"""

with open("c:/Users/harsh/Desktop/AgcSyllabus/syllabusData.js", "w", encoding="utf-8") as f:
    f.write(new_content)

print("Updated syllabusData.js with BCA 2024 (1st to 6th Semesters) successfully!")
