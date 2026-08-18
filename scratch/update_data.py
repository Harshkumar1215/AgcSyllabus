import json
import re

bca_2025 = {
    "id": "bca-2025",
    "name": "BCA (Bachelor of Computer Applications)",
    "shortName": "BCA 2025",
    "batch": "Batch 2025 Onwards (AGC Department Scheme)",
    "duration": "3 Years (6 Semesters)",
    "eligibility": "10+2 in any stream with minimum 40% marks.",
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
                    "outcomes": [
                        "Understand types of Sets & applications in daily life.",
                        "Understand relations & functions.",
                        "Understand Propositional Logic & Calculus.",
                        "Represent real life data using Matrices.",
                        "Calculate Probability & evaluate risks."
                    ],
                    "units": [
                        { "unitNumber": "Part I", "title": "Sets, Relations & Functions", "topics": ["Sets: Objectives, Representation, Null Set, Singleton, Finite/Infinite, Equal, Disjoint, Power Set, Universal Set, Venn Diagrams, Applications", "Relations & Functions: Ordered Pairs, Cartesian Product, Equivalence Relations, Function Types & Compositions"] },
                        { "unitNumber": "Part II", "title": "Logic & Propositional Calculus", "topics": ["Logic Statements, Connectives, Conjunction, Disjunction, Negation, Logical Equivalence, Tautologies & Contradictions"] },
                        { "unitNumber": "Part III", "title": "Matrices & Progressions", "topics": ["Matrices: Types, Matrix Operations, Transpose, Inverse, System of Linear Equations", "Progressions: Arithmetic Progression (AP), Geometric Progression (GP), Means"] },
                        { "unitNumber": "Part IV", "title": "Probability", "topics": ["Random Experiment, Sample Space, Events, Equally Likely, Independent Events, Conditional Probability"] }
                    ],
                    "textbooks": ["Discrete Mathematics and its Applications, Kenneth H. Rosen.", "Elementary Mathematics, Dr. RD Sharma.", "Comprehensive Mathematics, Parmanand Gupta."]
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
                    "outcomes": [
                        "Identify input & output devices.",
                        "Utilize functioning of computer system components.",
                        "Explain languages, OS & Word Processing.",
                        "Prepare documents using Spreadsheet & Presentation software.",
                        "Illustrate e-payment systems & emerging IT trends."
                    ],
                    "units": [
                        { "unitNumber": "Part I", "title": "Human Computer Interface & Hardware", "topics": ["Hardware/Software concepts, CPU, Registers, System Bus, Memory Unit, Cache, SMPS, Motherboard, Ports", "Input/Output Devices: Keyboard, Mouse, Scanner, OCR, OMR, Barcode Reader, Web Cam, Monitor, Printer, Plotter", "Memory: RAM, ROM, Hard Disks, Optical Disks", "Data Representation: Binary, Decimal, Hex, Octal, Conversions & Binary Arithmetic"] },
                        { "unitNumber": "Part II", "title": "Computing Concepts & Word Processing", "topics": ["Languages: Machine, Assembly, High-Level; OS as User Interface, Utilities", "Word Processing: Editing, Formatting, Tables, Page Setup, Macros, Mail Merge, Equation Editor"] },
                        { "unitNumber": "Part III", "title": "Spreadsheet & Presentation Graphics", "topics": ["Spreadsheet: Worksheets, Data Types, Formulas, Cell Referencing, Sorting, Filtering, Charts & Graphs", "Presentation Software: Templates, Views, Slide Formatting, Animation, Slide Shows"] },
                        { "unitNumber": "Part IV", "title": "E-Payment Systems & Emerging Technologies", "topics": ["Electronic Payment: Secure SET, Digital Cash, E-Cheque, Smart Cards, Bitcoins, Crypto, EFT, UPI, IMPS, Digital Signatures", "Emerging Tech: Intro to Bluetooth, Cloud Computing, Big Data, Data Mining, Mobile Computing, IoT"] }
                    ],
                    "textbooks": ["Introduction to Computers, Peter Norton.", "Computers Today, D. H. Sanders, McGraw Hill.", "Computers, Larry Long & Nancy Long."]
                },
                {
                    "code": "BCA25101",
                    "name": "Programming in C",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "outcomes": [
                        "Design algorithms & choose right data types.",
                        "Implement C programs, operators & I/O functions.",
                        "Apply control statements for logical output.",
                        "Understand arrays, functions, structures & file handling."
                    ],
                    "units": [
                        { "unitNumber": "Part I", "title": "Logic Development & Fundamentals", "topics": ["Flowcharts, Problem Analysis, Pseudocode & Algorithms, Character Set, Identifiers, Keywords, Data Types", "Operators: Arithmetic, Unary, Relational, Logical, Assignment & Conditional, Library Functions", "Formatted & Unformatted Console I/O"] },
                        { "unitNumber": "Part II", "title": "Control Flow, Strings & Storage Classes", "topics": ["Control Statements: while, do-while, for, nested loops, if-else, switch, break, continue", "Strings: Declaration, String Handling Functions & Manipulation", "Storage Classes: Automatic, External, Static Variables"] },
                        { "unitNumber": "Part III", "title": "Functions & Arrays", "topics": ["Functions: Definition, Arguments, Call by Value vs Reference, Prototypes, Recursion", "Arrays: 1D & Multi-dimensional Arrays, Array Processing"] },
                        { "unitNumber": "Part IV", "title": "Structures, Pointers & File Handling", "topics": ["Structures & Unions: User defined types, Structure Pointers, Command Line Arguments", "Pointers: Declaration, Address-of, Dereferencing, Pointers & Arrays", "File Handling: File operations, modes, file pointers, fseek, ftell, rewind"] }
                    ],
                    "textbooks": ["Let us C, Yashvant Kanetkar, BPB Publications.", "Programming in C, Byron Gottfried, McGraw Hill.", "Object Oriented Programming, Lafore R."]
                },
                {
                    "code": "BCA25102",
                    "name": "Introduction to IT Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Word Processing: Font Formatting, Drop Cap, Headers/Footers, Resumes & Newsletters, Mail Merge",
                        "Spreadsheet: Scheduler Creation, Formulas (AVERAGE, VLOOKUP), Split Cells, Pivot Tables",
                        "PowerPoint: Interactive Presentations, Slide Master, Custom Animation & Transitions",
                        "Internet Applications: Browser Setup, E-mail Account Setup, Online Banking & Bill Payment"
                    ]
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
                        "Prepare designs for Flex & NSS Certificates",
                        "Design Business Cards, Envelopes & Invoices",
                        "Create Newsletters, Invitation Cards & Advert Brochures",
                        "Design College/Govt Logos with Watermarks & Playcards",
                        "Design & Print Question Paper & Flex Collage"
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
                        "Basic Programs: Print message, Add numbers, Square & Average",
                        "Operators & Expressions: Net Salary Calculation, Area of Circle & Cube Volume",
                        "Control Flow: Nested If, Switch Calculator, Prime Number Check, Factorial",
                        "Arrays & Strings: Matrix Addition, String Length, Copy, Compare, Reverse",
                        "Pointers, Structures & Files: Pointer Arithmetic, Student I-Card Structure, File Read/Write Operations"
                    ]
                },
                {
                    "code": "AEC25101",
                    "name": "Effective Communication",
                    "type": "AECC",
                    "category": "Theory",
                    "credits": 2,
                    "hours": 22,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Communication & Non-Verbal Cues", "topics": ["Communication Meaning, Process, Kinds, Barriers & Overcoming Barriers", "Non-Verbal Communication Components & Cues"] },
                        { "unitNumber": "Part II", "title": "Grammar Fundamentals", "topics": ["Parts of Speech, Tenses, Active & Passive Voice"] },
                        { "unitNumber": "Part III", "title": "Effective Listening Skills", "topics": ["Listening vs Hearing, Effective Listening Techniques, Types & Barriers"] },
                        { "unitNumber": "Part IV", "title": "Reading & Presentation Skills", "topics": ["Reading Techniques & Comprehension, Presentation Skills & Audio-Visual Aids"] }
                    ],
                    "textbooks": ["Technical Communication, Meenakshi Raman & Sangeeta Sharma, Oxford.", "Communication Skills, Sanjay Kumar & Pushp Lata."]
                },
                {
                    "code": "VAC24101",
                    "name": "Universal Human Values",
                    "type": "Value Added",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Introduction to Value Education", "topics": ["Need, Process & Self-Exploration of Value Education"] },
                        { "unitNumber": "Part II", "title": "Basic Human Aspirations", "topics": ["Basic Human Aspirations & Fulfillment Program"] },
                        { "unitNumber": "Part III", "title": "Harmony in Self & Body", "topics": ["Understanding Human Being as Co-existence of Self (I) and Body, Harmony in Self & Body"] },
                        { "unitNumber": "Part IV", "title": "Harmony in Family, Society & Nature", "topics": ["Harmony in Family, Extending to Society, Harmony in Nature & Existence"] }
                    ],
                    "textbooks": ["A Foundation Course in Human Values and Professional Ethics, R.R. Gaur, R. Sangal, G.P. Bagaria."]
                }
            ]
        },
        {
            "sem": 2,
            "title": "Semester 2",
            "totalCredits": 20,
            "totalMarks": 900,
            "subjects": [
                {
                    "code": "BCA24201",
                    "name": "Fundamental of Statistics",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Statistics Intro & Data Collection", "topics": ["Origin, Scope, Functions, Limitations & Distrust of Statistics", "Primary & Secondary Data Collection Methods, Rounding off & Statistical Errors"] },
                        { "unitNumber": "Part II", "title": "Classification & Graphical Presentation", "topics": ["Frequency Distribution, Tabular Presentation Rules & Construction", "Diagrammatic & Graphical Presentation: Histograms, Polygons, Ogive Curves"] },
                        { "unitNumber": "Part III", "title": "Measures of Central Tendency", "topics": ["Arithmetic Mean, Median, Mode, Harmonic Mean: Properties, Merits & Demerits"] },
                        { "unitNumber": "Part IV", "title": "Measures of Dispersion", "topics": ["Range, Standard Deviation, Mean Deviation, Coefficient of Variation"] }
                    ],
                    "textbooks": ["Statistics and Data Analysis, Abebe, Daniels, McKean.", "Introductory Statistics, Weiss, N.A."]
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
                        { "unitNumber": "Part I", "title": "Logic Gates & Boolean Algebra", "topics": ["Logic Gates: AND, OR, NOT, NAND, NOR, XOR, XNOR", "Boolean Algebra: Simplification, SOP/POS Forms, K-Map Simplification"] },
                        { "unitNumber": "Part II", "title": "Combinational Logic Circuits", "topics": ["Half/Full Adders & Subtractors, Parallel Binary Adder, Multiplexers, Demultiplexers, Encoders, Decoders"] },
                        { "unitNumber": "Part III", "title": "Sequential Logic Circuits", "topics": ["Latches, Flip-Flops: RS, JK, Master-Slave JK, D, T Flip-Flops, Race Around Condition"] },
                        { "unitNumber": "Part IV", "title": "Computer Organization & Bus System", "topics": ["Von Neumann, Harvard, RISC/CISC Architectures, Instruction Formats", "Common Bus System: 16-Bit Common Bus & Register Micro-operations"] }
                    ],
                    "textbooks": ["Computer Organization and Architecture, Stallings, 8th Ed.", "Digital Fundamentals, Floyd."]
                },
                {
                    "code": "BCA24203",
                    "name": "Object Oriented Programming using C++",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "OOP Principles & C++ Overview", "topics": ["Basic features of OOP, Structure of C++ Program, Procedure vs OOP comparison"] },
                        { "unitNumber": "Part II", "title": "Classes, Objects & Constructors", "topics": ["Class Definition, Member Functions, Access Specifiers, Array of Objects", "Constructors: Default, Parameterized, Copy, Multiple Constructors, Destructors"] },
                        { "unitNumber": "Part III", "title": "Inheritance & Operator Overloading", "topics": ["Inheritance Types: Single, Multiple, Multilevel, Hierarchical, Hybrid", "Operator Overloading: Unary & Binary Overloading Rules"] },
                        { "unitNumber": "Part IV", "title": "Polymorphism & File Handling", "topics": ["Virtual Functions, Pure Virtual Functions, Abstract Classes", "File Streams, Opening/Closing Files, File Pointers & I/O Operations"] }
                    ],
                    "textbooks": ["Object Oriented Programming with C++, E. Balagurusamy, 4th Ed.", "Object Oriented Programming in Turbo C++, Robert Lafore."]
                },
                {
                    "code": "BCA24204",
                    "name": "Object Oriented Programming using C++ Laboratory",
                    "type": "Skill Enhancement Lab",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Reference Variables & Swapping, Largest of 3 Numbers, Factorial",
                        "Bank Account Class with Deposit/Withdrawal & Array of Objects",
                        "Function Overloading for Triangle Area Calculation",
                        "Inheritance: Publication Class (Book/Tape) & Exam Results (Student/Exam/Result)",
                        "Operator Overloading: Unary ++ and Binary +",
                        "Virtual Functions, Abstract Classes, File I/O Operations"
                    ]
                },
                {
                    "code": "BCA25201",
                    "name": "Fundamental of Statistics Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Data Sorting, Addition/Subtraction/Multiplication in Excel",
                        "Tabular & Graphical Presentation of College Student Strength",
                        "Central Tendency & Frequency Distributions (Histogram, Ogive)",
                        "Median, Mode & Dispersion (Range, Standard Deviation) in Spreadsheet"
                    ]
                },
                {
                    "code": "BCA25202",
                    "name": "Computer System Architecture Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Truth Table Verification of Logic Gates & Universal Gates",
                        "Half/Full Adder & Subtractor Circuits",
                        "Decoders, Encoders, MUX & DEMUX Circuits",
                        "Flip-Flops (SR, JK, Master-Slave, D, T)",
                        "Asynchronous & Synchronous Up/Down/MOD-N Counters"
                    ]
                },
                {
                    "code": "BCA25203",
                    "name": "Feature Engineering",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 2,
                    "hours": 22,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Data & Feature Preprocessing", "topics": ["Features in Machine Learning, Numerical vs Categorical Data Types", "Missing Data Handling, Cleaning, Feature Scaling, Normalization"] },
                        { "unitNumber": "Part II", "title": "Numerical & Categorical Feature Techniques", "topics": ["Binning, Discretization, Polynomial Features, One-Hot Encoding, Label Encoding"] },
                        { "unitNumber": "Part III", "title": "Feature Selection Methods", "topics": ["Feature Selection: Filter, Wrapper, and Hybrid Methods"] },
                        { "unitNumber": "Part IV", "title": "Feature Reduction", "topics": ["Principal Component Analysis (PCA) Concepts & Applications"] }
                    ],
                    "textbooks": ["Data Science and Data Analytics Using Python, M.C. Trivedi.", "Feature Engineering for Machine Learning, Alice Zheng & Amanda Casari."]
                },
                {
                    "code": "VAC24201",
                    "name": "Environmental Studies & Sustainability",
                    "type": "Value Added",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Environmental Studies & Climate Change", "topics": ["Multidisciplinary Nature, Individual Role in Protection, Climate Change Causes & Mitigation"] },
                        { "unitNumber": "Part II", "title": "Ecosystem Dynamics", "topics": ["Ecosystem Structure, Energy Flow, Food Chains, Food Web, Ecological Pyramids"] },
                        { "unitNumber": "Part III", "title": "Biodiversity & Pollution Control", "topics": ["Biodiversity Hotspots & Conservation, Pollution Types (Air, Water, Soil, Noise), Waste Management"] },
                        { "unitNumber": "Part IV", "title": "Social Issues & Disaster Management", "topics": ["Global Warming, Acid Rain, Wildlife & Forest Acts, Population Growth & Disaster Management"] }
                    ],
                    "textbooks": ["Environmental Studies, S.M. Saxena.", "Environmental Sciences, Jaswinder Kaur."]
                },
                {
                    "code": "EMC-25101",
                    "name": "Entrepreneurship Setup and Launch",
                    "type": "Skill Enhancement Lab",
                    "category": "Lab",
                    "credits": 2,
                    "hours": 4,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "12-Week Action Lab: Defining Entrepreneurship & Identifying Local Entrepreneurs",
                        "Personal Value Map Creation (Need, Skill, Offer)",
                        "Selecting Business Path (Content, Dropshipping, Cloud Kitchen, Services)",
                        "Customer Validation, Product Launch & Achieving First ₹100 / ₹10,000 Revenue Target"
                    ]
                }
            ]
        },
        {
            "sem": 3,
            "title": "Semester 3",
            "totalCredits": 22,
            "totalMarks": 900,
            "subjects": [
                {
                    "code": "BCA25301",
                    "name": "Computer Networks",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Network Types & Topologies", "topics": ["LAN, MAN, WAN, Topologies (Bus, Star, Ring, Mesh, Hybrid), Transmission Media, Switching Techniques"] },
                        { "unitNumber": "Part II", "title": "Data Communication & Network Layer", "topics": ["Modems, Transmission Modes, MAC Sublayer (CSMA/CD), IEEE 802 Standards, Routing Algorithms, Leaky/Token Bucket"] },
                        { "unitNumber": "Part III", "title": "Reference Models & Data Link / Transport Layers", "topics": ["OSI vs TCP/IP Models, Data Link Framing, Error & Flow Control, Transport Protocols (TCP/UDP)"] },
                        { "unitNumber": "Part IV", "title": "Application Layers & Protocols", "topics": ["Session & Presentation Layers, Cryptography, Application Layer (WWW, DNS, FTP, HTTP)"] }
                    ],
                    "textbooks": ["Computer Networks, Andrew Tanenbaum, 5th Ed.", "Data Communication and Networking, Behrouz A. Forouzan."]
                },
                {
                    "code": "BCA25302",
                    "name": "Data Structures",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Arrays, Pointers & Recursion", "topics": ["Algorithms, Complexity, Arrays (1D & Multi-D), Pointers, Memory Allocation, Strings"] },
                        { "unitNumber": "Part II", "title": "Stacks & Queues", "topics": ["Stacks: Operations, Multiple Stacks; Queues: Circular Queue, Deque, Priority Queue"] },
                        { "unitNumber": "Part III", "title": "Linked Lists & Trees", "topics": ["Singly, Doubly, Circular Linked Lists; Binary Trees, BST, Threaded Trees, AVL Trees, B-Trees"] },
                        { "unitNumber": "Part IV", "title": "Graphs, Sorting & Hashing", "topics": ["Graph Traversals (BFS, DFS), Shortest Path, Sorting (Quick, Merge, Selection, Bubble), Hashing & Collision Resolution"] }
                    ],
                    "textbooks": ["Data Structures and Algorithms Implementation through C, Brijesh Bakariya.", "Data Structures and Program Design in C, Kruse R.L."]
                },
                {
                    "code": "BCA25303",
                    "name": "Web Designing",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Internet Basics & HTML", "topics": ["Internet Domains, Client IP, Web Browsers, HTML Basics & Tags"] },
                        { "unitNumber": "Part II", "title": "HTML Formatting, Lists, Frames & CSS", "topics": ["Formatting Tags, Lists, Graphics, Frames, CSS Style Tags, Image Hyperlinks, Tables"] },
                        { "unitNumber": "Part III", "title": "HTML Forms", "topics": ["Form Elements: Text, Password, Checkbox, Radio, Select & Options"] },
                        { "unitNumber": "Part IV", "title": "JavaScript Fundamentals", "topics": ["JS Variables, Operators, Loops, Functions, Strings, Arrays, Dates, Math, JSON"] }
                    ],
                    "textbooks": ["Internet for Everyone, Alexis Leon.", "Fundamentals of Internet and WWW, Greenlaw & Heppe."]
                },
                {
                    "code": "BCA25304",
                    "name": "Computer Networks Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Networking Devices & Component Familiarization",
                        "Resource Sharing (File & Printer)",
                        "TCP/IP Configuration & Dynamic IP Setup",
                        "Straight & Cross Cable Preparation",
                        "Packet Tracer Simulation, FTP & Proxy Server Configuration, Ping & Ipconfig Troubleshooting"
                    ]
                },
                {
                    "code": "BCA25305",
                    "name": "Data Structures Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Array Operations: Insertion, Deletion, Merging, Matrix Addition/Multiplication",
                        "String Operations & Recursion",
                        "Stack & Queue Operations (Infix to Postfix, Circular Queue)",
                        "Linked List Operations (Singly & Doubly)",
                        "Binary Search Tree, BFS/DFS Graph Traversal & Sorting Algorithms"
                    ]
                },
                {
                    "code": "BCA25306",
                    "name": "Web Designing Laboratory",
                    "type": "Skill Enhancement Lab",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "HTML Basic Page Design, College Letterhead & Student Bio-Data",
                        "Audio/Video Embedding & Page Hyperlinking",
                        "Department Timetable & Multi-Pane Frame Layouts",
                        "JavaScript Login & Registration Form Validation",
                        "Institute/Department Website Development Project"
                    ]
                },
                {
                    "code": "BCA25307",
                    "name": "Introduction to Artificial Intelligence",
                    "type": "Professional Elective-I",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "AI Intro & Intelligent Agents", "topics": ["Rational Agents, Environments, Knowledge-Based Agents, Problem Solving Agents"] },
                        { "unitNumber": "Part II", "title": "Search Techniques & Game Playing", "topics": ["Uninformed Search (DFS, BFS), Informed Search (Best First, A*, AO*), Minimax Search & Alpha-Beta Pruning"] },
                        { "unitNumber": "Part III", "title": "Logical Reasoning & Inference", "topics": ["Propositional Logic, Predicate Calculus, Forward/Backward Chaining, Resolution"] },
                        { "unitNumber": "Part IV", "title": "Prompt Engineering & Generative AI", "topics": ["Principles of Prompting, LLM Prompts, Prompt Components, ChatGPT & Google Gemini Applications"] }
                    ],
                    "textbooks": ["Artificial Intelligence: A Modern Approach, Russel & Norvig.", "Artificial Intelligence, Elaine Rich, Kevin Knight."]
                },
                {
                    "code": "BCA25308",
                    "name": "Software Engineering",
                    "type": "Professional Elective-I",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Software Process Models", "topics": ["Need for Software Engineering, Prescriptive & Unified Process Models"] },
                        { "unitNumber": "Part II", "title": "Requirements & Cost Estimation", "topics": ["System Analyst Role, SRS Properties, Decision Trees/Tables, Software Cost Estimation"] },
                        { "unitNumber": "Part III", "title": "Software Design Activities", "topics": ["Cohesion, Coupling, Structured Analysis, Function vs Object-Oriented Design"] },
                        { "unitNumber": "Part IV", "title": "Testing & Software Metrics", "topics": ["Unit, Integration, System Testing, Maintenance, Software Metrics & Measurement"] }
                    ],
                    "textbooks": ["An Integrated Approach to Software Engineering, Pankaj Jalote.", "Software Engineering, Ian Sommerville."]
                },
                {
                    "code": "BCA25309",
                    "name": "Data Security & Privacy",
                    "type": "Professional Elective-I",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Cryptography Fundamentals & Ciphers", "topics": ["Security Goals, Cryptographic Attacks, Substitution/Transposition Ciphers, Block Ciphers"] },
                        { "unitNumber": "Part II", "title": "DES, AES & Digital Signatures", "topics": ["DES Structure, AES Cipher, RSA Cryptosystem, Digital Signatures, Data Hiding in Text"] },
                        { "unitNumber": "Part III", "title": "Data Hiding in Images", "topics": ["LSB Encoding, BPCS Steganography, Watermarking, JPEG Steganography"] },
                        { "unitNumber": "Part IV", "title": "Privacy & Legal Issues", "topics": ["Privacy Concepts, Web & Email Security, Legal & Ethical Issues in Computer Security"] }
                    ],
                    "textbooks": ["Cryptography and Network Security, Behrouz A. Forouzan.", "Data Privacy and Security, Salomon David."]
                }
            ]
        },
        {
            "sem": 4,
            "title": "Semester 4",
            "totalCredits": 22,
            "totalMarks": 900,
            "subjects": [
                {
                    "code": "BCA25401",
                    "name": "Programming in Python",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Python Overview & Fundamentals", "topics": ["Python Features, Applications, Data Types, Operators, Expressions & Input/Output"] },
                        { "unitNumber": "Part II", "title": "Control Structures & Native Data Types", "topics": ["Loops, Decision Statements, Lists, Tuples, Sets, Dictionaries, String Operations"] },
                        { "unitNumber": "Part III", "title": "Functions & Modules", "topics": ["User Defined Functions, Recursion, Scope, Modules & Python Packages"] },
                        { "unitNumber": "Part IV", "title": "Exception Handling, Files & OOP", "topics": ["Exception Handling, File Read/Write Operations, Classes, Objects & Attributes"] }
                    ],
                    "textbooks": ["Programming in Python, Pooja Sharma, BPB Publications.", "Core Python Programming, R. Nageswara Rao."]
                },
                {
                    "code": "BCA25402",
                    "name": "Database Management Systems",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "DBMS Intro & ER Model", "topics": ["DBMS Architecture, Data Models, Entity Relationship Diagrams"] },
                        { "unitNumber": "Part II", "title": "Relational Algebra, SQL & PL/SQL", "topics": ["Relational Algebra, SQL (DDL, DML, DCL), PL/SQL Cursors, Procedures & Triggers"] },
                        { "unitNumber": "Part III", "title": "Database Normalization", "topics": ["1NF, 2NF, 3NF, BCNF, 4NF, 5NF, DKNF Normal Forms"] },
                        { "unitNumber": "Part IV", "title": "Concurrency, Recovery & Distributed Databases", "topics": ["Concurrency Control, Recovery, Database Security, Distributed Databases"] }
                    ],
                    "textbooks": ["Database System Concepts, Silberschatz, Korth, Sudarshan.", "An Introduction to Database System, Bipin C. Desai."]
                },
                {
                    "code": "BCA25403",
                    "name": "Operating Systems",
                    "type": "Core Theory",
                    "category": "Theory",
                    "credits": 4,
                    "hours": 44,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "OS Fundamentals & Process Management", "topics": ["OS Functions, Kernel/Shell, PCB, State Transitions, Process Synchronization"] },
                        { "unitNumber": "Part II", "title": "CPU Scheduling", "topics": ["Preemptive vs Non-Preemptive, FCFS, SJF, Round-Robin, Multilevel Queue"] },
                        { "unitNumber": "Part III", "title": "Memory Management & Virtual Memory", "topics": ["Address Binding, Paging, Segmentation, Demand Paging & Page Replacement"] },
                        { "unitNumber": "Part IV", "title": "I/O, File Management & Advanced OS", "topics": ["I/O Devices, File Systems, Distributed/Real-Time OS, Linux Case Study"] }
                    ],
                    "textbooks": ["Operating System Principles, Silberschatz & Galvin.", "Principles of Operating System, Naresh Chauhan."]
                },
                {
                    "code": "BCA25404",
                    "name": "Programming in Python Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Basic Programs: Arithmetic, 2D/3D Shape Calculations, Quadratic Equations",
                        "Control Flow: Multiplication Tables, Fibonacci Series, Prime Numbers in Range",
                        "Lists & Dictionaries: Matrix Operations, Vowels Counting, Palindrome Check",
                        "Functions, Modules & Files: Module Creation, Rectangle/Circle Class, File Read/Append"
                    ]
                },
                {
                    "code": "BCA25405",
                    "name": "Database Management Systems Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "DDL, DML, DCL Commands (CREATE, ALTER, DROP, INSERT, UPDATE, DELETE)",
                        "Nested Queries, Aggregate Functions & Library Schema SQL",
                        "PL/SQL Blocks: Loop Sum, Triggers for Uppercase Conversion, Doctor Salary Updates"
                    ]
                },
                {
                    "code": "BCA25406",
                    "name": "Operating Systems Laboratory",
                    "type": "Core Practical",
                    "category": "Lab",
                    "credits": 1,
                    "hours": 2,
                    "internalMarks": 60,
                    "externalMarks": 40,
                    "totalMarks": 100,
                    "labExperiments": [
                        "Installation of Windows & Linux OS (Dual Boot Setup)",
                        "Scheduling Algorithms Simulation (FCFS, SJF, Round-Robin)",
                        "Vi Editor Commands & Shell Scripting (Variables, I/O, Control Statements)"
                    ]
                },
                {
                    "code": "BCA25407",
                    "name": "Design Thinking and Innovation",
                    "type": "Skill Enhancement",
                    "category": "Theory",
                    "credits": 2,
                    "hours": 22,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Basics of Design Thinking", "topics": ["Innovation in Business, Creative Problem Solving, Customer Centricity, Empathize-Define-Ideate-Prototype-Implement"] },
                        { "unitNumber": "Part II", "title": "Empathy in Innovation", "topics": ["Developing Empathy, Observing Information, Group Activities, Identifying Wicked Problems"] },
                        { "unitNumber": "Part III", "title": "Ideate, Prototype & Implement", "topics": ["Brainstorming, Customer Experience Mapping, Rapid Prototyping"] },
                        { "unitNumber": "Part IV", "title": "Feedback & Re-Design", "topics": ["Feedback Loop, Ergonomic Challenges, Final Concept Testing & Presentation"] }
                    ],
                    "textbooks": ["Developing Thinking Skills, E Balaguruswamy.", "Change by Design, Tim Brown."]
                },
                {
                    "code": "BCA25408",
                    "name": "Cloud Computing",
                    "type": "Professional Elective-II",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Overview & Migration", "topics": ["Grid, Cluster, Utility & Cloud Computing, Migration 7-Step Model, Virtualization & Hypervisors (Xen, VMware)"] },
                        { "unitNumber": "Part II", "title": "Capacity Planning", "topics": ["Elasticity vs Scalability, Baseline Measurements, System Metrics, Load Testing"] },
                        { "unitNumber": "Part III", "title": "SLA Management", "topics": ["Types of SLA, SLA Life Cycle, Automated Policy-based Management"] },
                        { "unitNumber": "Part IV", "title": "Cloud Security & Industry Platforms", "topics": ["Securing Data, Encryption, AWS (Compute, Storage), Google AppEngine, Microsoft Azure"] }
                    ],
                    "textbooks": ["Mastering Cloud Computing, Rajkumar Buyya.", "Cloud Computing Bible, Barrie Sosinsky."]
                },
                {
                    "code": "BCA25409",
                    "name": "Introduction to Biometrics",
                    "type": "Professional Elective-II",
                    "category": "Theory",
                    "credits": 3,
                    "hours": 33,
                    "internalMarks": 40,
                    "externalMarks": 60,
                    "totalMarks": 100,
                    "units": [
                        { "unitNumber": "Part I", "title": "Biometric Concepts & Frameworks", "topics": ["Biometric System Modes & Architecture, Fingerprint, Face & Iris Recognition"] },
                        { "unitNumber": "Part II", "title": "Retina & Keystroke Dynamics", "topics": ["Retina & Hand Recognition, Signature & Handwriting Technology, Keystroke Dynamics"] },
                        { "unitNumber": "Part III", "title": "Multibiometrics & Voice", "topics": ["Multi-biometric Fusion Systems, Voice & Speech Biometrics"] },
                        { "unitNumber": "Part IV", "title": "Biometric Applications", "topics": ["Biometric System Security, Anti-spoofing, Real-world Application Domains"] }
                    ],
                    "textbooks": ["Handbook of Biometrics, Anil K. Jain.", "Introduction to Biometrics, Anil K. Jain, Arun A. Ross."]
                }
            ]
        }
    ]
}

# Read existing syllabusData.js to preserve MCA data
with open("c:/Users/harsh/Desktop/AgcSyllabus/syllabusData.js", "r", encoding="utf-8") as f:
    text = f.read()

# Extract MCA 2025 and MCA 2021 from text using regex or JS parsing
mca_2025_match = re.search(r'\{\s*id:\s*"mca-2025".*?\n    \},', text, re.DOTALL)
mca_2021_match = re.search(r'\{\s*id:\s*"mca-2021".*?\n    \}', text, re.DOTALL)

mca_2025_str = mca_2025_match.group(0) if mca_2025_match else ""
mca_2021_str = mca_2021_match.group(0) if mca_2021_match else ""

bca_2025_str = json.dumps(bca_2025, indent=6)

new_content = f"""/**
 * AGC Syllabus Hub Data Source
 * Amritsar Group of Colleges (AGC) & IKGPTU
 * Master of Computer Applications (MCA Batch 2025 & 2021) & Bachelor of Computer Applications (BCA Batch 2025)
 */

const SYLLABUS_DATA = {{
  university: "I. K. Gujral Punjab Technical University Jalandhar",
  college: "Amritsar Group of Colleges (AGC Syllabus Hub)",
  courses: [
{bca_2025_str},
{mca_2025_str}
{mca_2021_str}
  ]
}};
"""

with open("c:/Users/harsh/Desktop/AgcSyllabus/syllabusData.js", "w", encoding="utf-8") as f:
    f.write(new_content)

print("Updated syllabusData.js successfully!")
