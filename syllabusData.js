/**
 * AGC Syllabus Hub Data Source
 * Amritsar Group of Colleges (AGC) & IKGPTU
 * Master of Computer Applications (MCA Batch 2025 & 2021) & Bachelor of Computer Applications (BCA Batch 2025 & 2021)
 */

const SYLLABUS_DATA = {
  university: "I. K. Gujral Punjab Technical University Jalandhar",
  college: "Amritsar Group of Colleges (AGC Syllabus Hub)",
  courses: [
{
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Sets, Relations & Functions",
                                          "topics": [
                                                "Sets: Objectives, Representation, Null Set, Singleton, Finite/Infinite, Equal, Disjoint, Power Set, Universal Set, Venn Diagrams, Applications",
                                                "Relations & Functions: Ordered Pairs, Cartesian Product, Equivalence Relations, Function Types & Compositions"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Logic & Propositional Calculus",
                                          "topics": [
                                                "Logic Statements, Connectives, Conjunction, Disjunction, Negation, Logical Equivalence, Tautologies & Contradictions"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Matrices & Progressions",
                                          "topics": [
                                                "Matrices: Types, Matrix Operations, Transpose, Inverse, System of Linear Equations",
                                                "Progressions: Arithmetic Progression (AP), Geometric Progression (GP), Means"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Probability",
                                          "topics": [
                                                "Random Experiment, Sample Space, Events, Equally Likely, Independent Events, Conditional Probability"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Discrete Mathematics and its Applications, Kenneth H. Rosen.",
                                    "Elementary Mathematics, Dr. RD Sharma.",
                                    "Comprehensive Mathematics, Parmanand Gupta."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Human Computer Interface & Hardware",
                                          "topics": [
                                                "Hardware/Software concepts, CPU, Registers, System Bus, Memory Unit, Cache, SMPS, Motherboard, Ports",
                                                "Input/Output Devices: Keyboard, Mouse, Scanner, OCR, OMR, Barcode Reader, Web Cam, Monitor, Printer, Plotter",
                                                "Memory: RAM, ROM, Hard Disks, Optical Disks",
                                                "Data Representation: Binary, Decimal, Hex, Octal, Conversions & Binary Arithmetic"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Computing Concepts & Word Processing",
                                          "topics": [
                                                "Languages: Machine, Assembly, High-Level; OS as User Interface, Utilities",
                                                "Word Processing: Editing, Formatting, Tables, Page Setup, Macros, Mail Merge, Equation Editor"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Spreadsheet & Presentation Graphics",
                                          "topics": [
                                                "Spreadsheet: Worksheets, Data Types, Formulas, Cell Referencing, Sorting, Filtering, Charts & Graphs",
                                                "Presentation Software: Templates, Views, Slide Formatting, Animation, Slide Shows"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "E-Payment Systems & Emerging Technologies",
                                          "topics": [
                                                "Electronic Payment: Secure SET, Digital Cash, E-Cheque, Smart Cards, Bitcoins, Crypto, EFT, UPI, IMPS, Digital Signatures",
                                                "Emerging Tech: Intro to Bluetooth, Cloud Computing, Big Data, Data Mining, Mobile Computing, IoT"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Introduction to Computers, Peter Norton.",
                                    "Computers Today, D. H. Sanders, McGraw Hill.",
                                    "Computers, Larry Long & Nancy Long."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Logic Development & Fundamentals",
                                          "topics": [
                                                "Flowcharts, Problem Analysis, Pseudocode & Algorithms, Character Set, Identifiers, Keywords, Data Types",
                                                "Operators: Arithmetic, Unary, Relational, Logical, Assignment & Conditional, Library Functions",
                                                "Formatted & Unformatted Console I/O"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Control Flow, Strings & Storage Classes",
                                          "topics": [
                                                "Control Statements: while, do-while, for, nested loops, if-else, switch, break, continue",
                                                "Strings: Declaration, String Handling Functions & Manipulation",
                                                "Storage Classes: Automatic, External, Static Variables"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Functions & Arrays",
                                          "topics": [
                                                "Functions: Definition, Arguments, Call by Value vs Reference, Prototypes, Recursion",
                                                "Arrays: 1D & Multi-dimensional Arrays, Array Processing"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Structures, Pointers & File Handling",
                                          "topics": [
                                                "Structures & Unions: User defined types, Structure Pointers, Command Line Arguments",
                                                "Pointers: Declaration, Address-of, Dereferencing, Pointers & Arrays",
                                                "File Handling: File operations, modes, file pointers, fseek, ftell, rewind"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Let us C, Yashvant Kanetkar, BPB Publications.",
                                    "Programming in C, Byron Gottfried, McGraw Hill.",
                                    "Object Oriented Programming, Lafore R."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Communication & Non-Verbal Cues",
                                          "topics": [
                                                "Communication Meaning, Process, Kinds, Barriers & Overcoming Barriers",
                                                "Non-Verbal Communication Components & Cues"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Grammar Fundamentals",
                                          "topics": [
                                                "Parts of Speech, Tenses, Active & Passive Voice"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Effective Listening Skills",
                                          "topics": [
                                                "Listening vs Hearing, Effective Listening Techniques, Types & Barriers"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Reading & Presentation Skills",
                                          "topics": [
                                                "Reading Techniques & Comprehension, Presentation Skills & Audio-Visual Aids"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Technical Communication, Meenakshi Raman & Sangeeta Sharma, Oxford.",
                                    "Communication Skills, Sanjay Kumar & Pushp Lata."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Introduction to Value Education",
                                          "topics": [
                                                "Need, Process & Self-Exploration of Value Education"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Basic Human Aspirations",
                                          "topics": [
                                                "Basic Human Aspirations & Fulfillment Program"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Harmony in Self & Body",
                                          "topics": [
                                                "Understanding Human Being as Co-existence of Self (I) and Body, Harmony in Self & Body"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Harmony in Family, Society & Nature",
                                          "topics": [
                                                "Harmony in Family, Extending to Society, Harmony in Nature & Existence"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "A Foundation Course in Human Values and Professional Ethics, R.R. Gaur, R. Sangal, G.P. Bagaria."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Statistics Intro & Data Collection",
                                          "topics": [
                                                "Origin, Scope, Functions, Limitations & Distrust of Statistics",
                                                "Primary & Secondary Data Collection Methods, Rounding off & Statistical Errors"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Classification & Graphical Presentation",
                                          "topics": [
                                                "Frequency Distribution, Tabular Presentation Rules & Construction",
                                                "Diagrammatic & Graphical Presentation: Histograms, Polygons, Ogive Curves"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Measures of Central Tendency",
                                          "topics": [
                                                "Arithmetic Mean, Median, Mode, Harmonic Mean: Properties, Merits & Demerits"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Measures of Dispersion",
                                          "topics": [
                                                "Range, Standard Deviation, Mean Deviation, Coefficient of Variation"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Statistics and Data Analysis, Abebe, Daniels, McKean.",
                                    "Introductory Statistics, Weiss, N.A."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Logic Gates & Boolean Algebra",
                                          "topics": [
                                                "Logic Gates: AND, OR, NOT, NAND, NOR, XOR, XNOR",
                                                "Boolean Algebra: Simplification, SOP/POS Forms, K-Map Simplification"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Combinational Logic Circuits",
                                          "topics": [
                                                "Half/Full Adders & Subtractors, Parallel Binary Adder, Multiplexers, Demultiplexers, Encoders, Decoders"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Sequential Logic Circuits",
                                          "topics": [
                                                "Latches, Flip-Flops: RS, JK, Master-Slave JK, D, T Flip-Flops, Race Around Condition"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Computer Organization & Bus System",
                                          "topics": [
                                                "Von Neumann, Harvard, RISC/CISC Architectures, Instruction Formats",
                                                "Common Bus System: 16-Bit Common Bus & Register Micro-operations"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Computer Organization and Architecture, Stallings, 8th Ed.",
                                    "Digital Fundamentals, Floyd."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "OOP Principles & C++ Overview",
                                          "topics": [
                                                "Basic features of OOP, Structure of C++ Program, Procedure vs OOP comparison"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Classes, Objects & Constructors",
                                          "topics": [
                                                "Class Definition, Member Functions, Access Specifiers, Array of Objects",
                                                "Constructors: Default, Parameterized, Copy, Multiple Constructors, Destructors"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Inheritance & Operator Overloading",
                                          "topics": [
                                                "Inheritance Types: Single, Multiple, Multilevel, Hierarchical, Hybrid",
                                                "Operator Overloading: Unary & Binary Overloading Rules"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Polymorphism & File Handling",
                                          "topics": [
                                                "Virtual Functions, Pure Virtual Functions, Abstract Classes",
                                                "File Streams, Opening/Closing Files, File Pointers & I/O Operations"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Object Oriented Programming with C++, E. Balagurusamy, 4th Ed.",
                                    "Object Oriented Programming in Turbo C++, Robert Lafore."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Data & Feature Preprocessing",
                                          "topics": [
                                                "Features in Machine Learning, Numerical vs Categorical Data Types",
                                                "Missing Data Handling, Cleaning, Feature Scaling, Normalization"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Numerical & Categorical Feature Techniques",
                                          "topics": [
                                                "Binning, Discretization, Polynomial Features, One-Hot Encoding, Label Encoding"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Feature Selection Methods",
                                          "topics": [
                                                "Feature Selection: Filter, Wrapper, and Hybrid Methods"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Feature Reduction",
                                          "topics": [
                                                "Principal Component Analysis (PCA) Concepts & Applications"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Data Science and Data Analytics Using Python, M.C. Trivedi.",
                                    "Feature Engineering for Machine Learning, Alice Zheng & Amanda Casari."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Environmental Studies & Climate Change",
                                          "topics": [
                                                "Multidisciplinary Nature, Individual Role in Protection, Climate Change Causes & Mitigation"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Ecosystem Dynamics",
                                          "topics": [
                                                "Ecosystem Structure, Energy Flow, Food Chains, Food Web, Ecological Pyramids"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Biodiversity & Pollution Control",
                                          "topics": [
                                                "Biodiversity Hotspots & Conservation, Pollution Types (Air, Water, Soil, Noise), Waste Management"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Social Issues & Disaster Management",
                                          "topics": [
                                                "Global Warming, Acid Rain, Wildlife & Forest Acts, Population Growth & Disaster Management"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Environmental Studies, S.M. Saxena.",
                                    "Environmental Sciences, Jaswinder Kaur."
                              ]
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
                                    "Customer Validation, Product Launch & Achieving First \u20b9100 / \u20b910,000 Revenue Target"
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Network Types & Topologies",
                                          "topics": [
                                                "LAN, MAN, WAN, Topologies (Bus, Star, Ring, Mesh, Hybrid), Transmission Media, Switching Techniques"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Data Communication & Network Layer",
                                          "topics": [
                                                "Modems, Transmission Modes, MAC Sublayer (CSMA/CD), IEEE 802 Standards, Routing Algorithms, Leaky/Token Bucket"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Reference Models & Data Link / Transport Layers",
                                          "topics": [
                                                "OSI vs TCP/IP Models, Data Link Framing, Error & Flow Control, Transport Protocols (TCP/UDP)"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Application Layers & Protocols",
                                          "topics": [
                                                "Session & Presentation Layers, Cryptography, Application Layer (WWW, DNS, FTP, HTTP)"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Computer Networks, Andrew Tanenbaum, 5th Ed.",
                                    "Data Communication and Networking, Behrouz A. Forouzan."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Arrays, Pointers & Recursion",
                                          "topics": [
                                                "Algorithms, Complexity, Arrays (1D & Multi-D), Pointers, Memory Allocation, Strings"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Stacks & Queues",
                                          "topics": [
                                                "Stacks: Operations, Multiple Stacks; Queues: Circular Queue, Deque, Priority Queue"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Linked Lists & Trees",
                                          "topics": [
                                                "Singly, Doubly, Circular Linked Lists; Binary Trees, BST, Threaded Trees, AVL Trees, B-Trees"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Graphs, Sorting & Hashing",
                                          "topics": [
                                                "Graph Traversals (BFS, DFS), Shortest Path, Sorting (Quick, Merge, Selection, Bubble), Hashing & Collision Resolution"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Data Structures and Algorithms Implementation through C, Brijesh Bakariya.",
                                    "Data Structures and Program Design in C, Kruse R.L."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Internet Basics & HTML",
                                          "topics": [
                                                "Internet Domains, Client IP, Web Browsers, HTML Basics & Tags"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "HTML Formatting, Lists, Frames & CSS",
                                          "topics": [
                                                "Formatting Tags, Lists, Graphics, Frames, CSS Style Tags, Image Hyperlinks, Tables"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "HTML Forms",
                                          "topics": [
                                                "Form Elements: Text, Password, Checkbox, Radio, Select & Options"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "JavaScript Fundamentals",
                                          "topics": [
                                                "JS Variables, Operators, Loops, Functions, Strings, Arrays, Dates, Math, JSON"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Internet for Everyone, Alexis Leon.",
                                    "Fundamentals of Internet and WWW, Greenlaw & Heppe."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "AI Intro & Intelligent Agents",
                                          "topics": [
                                                "Rational Agents, Environments, Knowledge-Based Agents, Problem Solving Agents"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Search Techniques & Game Playing",
                                          "topics": [
                                                "Uninformed Search (DFS, BFS), Informed Search (Best First, A*, AO*), Minimax Search & Alpha-Beta Pruning"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Logical Reasoning & Inference",
                                          "topics": [
                                                "Propositional Logic, Predicate Calculus, Forward/Backward Chaining, Resolution"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Prompt Engineering & Generative AI",
                                          "topics": [
                                                "Principles of Prompting, LLM Prompts, Prompt Components, ChatGPT & Google Gemini Applications"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Artificial Intelligence: A Modern Approach, Russel & Norvig.",
                                    "Artificial Intelligence, Elaine Rich, Kevin Knight."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Software Process Models",
                                          "topics": [
                                                "Need for Software Engineering, Prescriptive & Unified Process Models"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Requirements & Cost Estimation",
                                          "topics": [
                                                "System Analyst Role, SRS Properties, Decision Trees/Tables, Software Cost Estimation"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Software Design Activities",
                                          "topics": [
                                                "Cohesion, Coupling, Structured Analysis, Function vs Object-Oriented Design"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Testing & Software Metrics",
                                          "topics": [
                                                "Unit, Integration, System Testing, Maintenance, Software Metrics & Measurement"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "An Integrated Approach to Software Engineering, Pankaj Jalote.",
                                    "Software Engineering, Ian Sommerville."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Cryptography Fundamentals & Ciphers",
                                          "topics": [
                                                "Security Goals, Cryptographic Attacks, Substitution/Transposition Ciphers, Block Ciphers"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "DES, AES & Digital Signatures",
                                          "topics": [
                                                "DES Structure, AES Cipher, RSA Cryptosystem, Digital Signatures, Data Hiding in Text"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Data Hiding in Images",
                                          "topics": [
                                                "LSB Encoding, BPCS Steganography, Watermarking, JPEG Steganography"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Privacy & Legal Issues",
                                          "topics": [
                                                "Privacy Concepts, Web & Email Security, Legal & Ethical Issues in Computer Security"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Cryptography and Network Security, Behrouz A. Forouzan.",
                                    "Data Privacy and Security, Salomon David."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Python Overview & Fundamentals",
                                          "topics": [
                                                "Python Features, Applications, Data Types, Operators, Expressions & Input/Output"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Control Structures & Native Data Types",
                                          "topics": [
                                                "Loops, Decision Statements, Lists, Tuples, Sets, Dictionaries, String Operations"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Functions & Modules",
                                          "topics": [
                                                "User Defined Functions, Recursion, Scope, Modules & Python Packages"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Exception Handling, Files & OOP",
                                          "topics": [
                                                "Exception Handling, File Read/Write Operations, Classes, Objects & Attributes"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Programming in Python, Pooja Sharma, BPB Publications.",
                                    "Core Python Programming, R. Nageswara Rao."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "DBMS Intro & ER Model",
                                          "topics": [
                                                "DBMS Architecture, Data Models, Entity Relationship Diagrams"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Relational Algebra, SQL & PL/SQL",
                                          "topics": [
                                                "Relational Algebra, SQL (DDL, DML, DCL), PL/SQL Cursors, Procedures & Triggers"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Database Normalization",
                                          "topics": [
                                                "1NF, 2NF, 3NF, BCNF, 4NF, 5NF, DKNF Normal Forms"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Concurrency, Recovery & Distributed Databases",
                                          "topics": [
                                                "Concurrency Control, Recovery, Database Security, Distributed Databases"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Database System Concepts, Silberschatz, Korth, Sudarshan.",
                                    "An Introduction to Database System, Bipin C. Desai."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "OS Fundamentals & Process Management",
                                          "topics": [
                                                "OS Functions, Kernel/Shell, PCB, State Transitions, Process Synchronization"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "CPU Scheduling",
                                          "topics": [
                                                "Preemptive vs Non-Preemptive, FCFS, SJF, Round-Robin, Multilevel Queue"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Memory Management & Virtual Memory",
                                          "topics": [
                                                "Address Binding, Paging, Segmentation, Demand Paging & Page Replacement"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "I/O, File Management & Advanced OS",
                                          "topics": [
                                                "I/O Devices, File Systems, Distributed/Real-Time OS, Linux Case Study"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Operating System Principles, Silberschatz & Galvin.",
                                    "Principles of Operating System, Naresh Chauhan."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Basics of Design Thinking",
                                          "topics": [
                                                "Innovation in Business, Creative Problem Solving, Customer Centricity, Empathize-Define-Ideate-Prototype-Implement"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Empathy in Innovation",
                                          "topics": [
                                                "Developing Empathy, Observing Information, Group Activities, Identifying Wicked Problems"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Ideate, Prototype & Implement",
                                          "topics": [
                                                "Brainstorming, Customer Experience Mapping, Rapid Prototyping"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Feedback & Re-Design",
                                          "topics": [
                                                "Feedback Loop, Ergonomic Challenges, Final Concept Testing & Presentation"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Developing Thinking Skills, E Balaguruswamy.",
                                    "Change by Design, Tim Brown."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Overview & Migration",
                                          "topics": [
                                                "Grid, Cluster, Utility & Cloud Computing, Migration 7-Step Model, Virtualization & Hypervisors (Xen, VMware)"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Capacity Planning",
                                          "topics": [
                                                "Elasticity vs Scalability, Baseline Measurements, System Metrics, Load Testing"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "SLA Management",
                                          "topics": [
                                                "Types of SLA, SLA Life Cycle, Automated Policy-based Management"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Cloud Security & Industry Platforms",
                                          "topics": [
                                                "Securing Data, Encryption, AWS (Compute, Storage), Google AppEngine, Microsoft Azure"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Mastering Cloud Computing, Rajkumar Buyya.",
                                    "Cloud Computing Bible, Barrie Sosinsky."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Biometric Concepts & Frameworks",
                                          "topics": [
                                                "Biometric System Modes & Architecture, Fingerprint, Face & Iris Recognition"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Retina & Keystroke Dynamics",
                                          "topics": [
                                                "Retina & Hand Recognition, Signature & Handwriting Technology, Keystroke Dynamics"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Multibiometrics & Voice",
                                          "topics": [
                                                "Multi-biometric Fusion Systems, Voice & Speech Biometrics"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Biometric Applications",
                                          "topics": [
                                                "Biometric System Security, Anti-spoofing, Real-world Application Domains"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Handbook of Biometrics, Anil K. Jain.",
                                    "Introduction to Biometrics, Anil K. Jain, Arun A. Ross."
                              ]
                        }
                  ]
            }
      ]
},
{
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Sets & Applications",
                                          "topics": [
                                                "Set: Representation, Types (Null, Singleton, Finite, Infinite, Equal, Equivalent, Disjoint, Subset, Power Set, Universal Set), Operations & Complement",
                                                "Applications of Sets in Real Life Problems"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Logic Statement",
                                          "topics": [
                                                "Connectives, Logic Operations (Conjunction, Disjunction, Negation), Logical Equivalence, Tautologies & Contradictions"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Matrices & Arithmetic Progression",
                                          "topics": [
                                                "Matrices: Types, Scalar Multiplication, Matrix Addition, Subtraction, Multiplication, Transpose",
                                                "Arithmetic Progression: Sum of Finite Quantities, Arithmetic Means"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Geometric Progression",
                                          "topics": [
                                                "Progressions Introduction, Geometric Series, Geometric Mean"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Discrete Mathematics and its Applications, Kenneth H. Rosen, 6th Ed.",
                                    "College Mathematics, Schaum's Series, TMH."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Human Computer Interface & Hardware",
                                          "topics": [
                                                "Hardware & Software Concepts, Functional Units of CPU, Registers, System Bus, Memory Unit, Cache, Inside Computer, SMPS, Motherboard, Ports",
                                                "Input/Output Devices: Keyboard, Mouse, Scanner, OCR, OMR, Barcode Reader, Monitor, Printer, Plotter",
                                                "Memory & Data Representation: Primary/Secondary, Binary, Octal, Hex Conversions, Binary Arithmetic"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Computing & Word Processing",
                                          "topics": [
                                                "Languages: Machine, Assembly, High-Level; OS as User Interface",
                                                "Word Processing: Editing, Formatting, Tables, Page Settings, Spell Check, Macros, Mail Merge, Equation Editor"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Spreadsheet & Presentation Graphics",
                                          "topics": [
                                                "Spreadsheet: Worksheets, Cell Formats, Formulas, Cell References, Sorting, Filtering, Charts & Graphs",
                                                "Presentation Graphics: Templates, Views, Slide Formatting, Animation, Slide Shows"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "E-Payment & Emerging Tech",
                                          "topics": [
                                                "E-Payment Systems: Secure SET, Digital Cash, E-Cheque, Smart Cards, UPI, IMPS, Crypto, Digital Signatures",
                                                "Emerging Tech: Bluetooth, Cloud Computing, Big Data, Data Mining, Mobile Computing, IoT"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Introduction to Information Technology, ITL Education Solutions, Pearson.",
                                    "Computer Fundamentals, A. Goel, Pearson."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Logic Development & Fundamentals",
                                          "topics": [
                                                "Flowcharts, Algorithms, Pseudocode, Character Set, Keywords, Data Types, Constants, Variables, Expressions",
                                                "Operators: Arithmetic, Unary, Relational, Logical, Assignment, Conditional",
                                                "Formatted & Unformatted Console I/O"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Control Statements & Strings",
                                          "topics": [
                                                "Loops: while, do-while, for, nested loops, if-else, switch, break, continue",
                                                "Strings & Storage Classes: Automatic, External, Static Variables"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Functions & Arrays",
                                          "topics": [
                                                "Functions: Definition, Arguments, Call by Value/Reference, Prototypes, Recursion",
                                                "Arrays: 1D & Multi-Dimensional Processing"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Structures, Pointers & File Handling",
                                          "topics": [
                                                "Structures & Unions: User Defined Types, Pointers to Structures",
                                                "Pointers & File Handling: Address-of, Dereferencing, File Operations, Modes, Pointers"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Programming in ANSI C, E. Balagurusamy, TMH.",
                                    "Let us C, Yashvant Kanetkar, BPB."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Theory of Communication",
                                          "topics": [
                                                "Types & Modes of Communication, Verbal & Non-Verbal"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Language & Reading",
                                          "topics": [
                                                "Intra-personal, Inter-personal, Group Communication, Barriers & Strategies, Comprehension & Summarizing"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Translation & Text Analysis",
                                          "topics": [
                                                "Translation (Hindi/Punjabi to English), Literary & Knowledge Texts"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Writing Skills",
                                          "topics": [
                                                "Report Writing, Letter Writing, Note Making & Documenting"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Fluency in English - Part II, Oxford University Press.",
                                    "Business English, Pearson."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Value Education & Self Exploration",
                                          "topics": [
                                                "Guidelines of Value Education, Process of Self Exploration, Basic Human Aspirations (Happiness & Prosperity)"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Self & Body Co-existence",
                                          "topics": [
                                                "Understanding Human Being as Co-existence of Self (I) and Body, Sanyama & Svasthya"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Harmony in Family & Society",
                                          "topics": [
                                                "Harmony in Family, Society & Entire Existence, Existence as Co-existence"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Holistic Development",
                                          "topics": [
                                                "Implication of Right Understanding, Professional Ethics"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "A Foundation Course in Value Education, R.R. Gaur, R. Sangal, G.P. Bagaria."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Statistics & Collection of Data",
                                          "topics": [
                                                "Origin, Scope, Functions, Uses, Limitations & Distrust of Statistics",
                                                "Primary & Secondary Data Collection, Statistical Errors, Rounding Off"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Classification & Data Presentation",
                                          "topics": [
                                                "Frequency Distribution, Tabular Presentation Rules & Types",
                                                "Graphic & Diagrammatic Presentation: Histograms, Polygons, Ogive Curves"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Measures of Central Tendency",
                                          "topics": [
                                                "Arithmetic Mean, Median, Mode, Harmonic Mean: Calculation, Merits & Demerits"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Measures of Dispersion",
                                          "topics": [
                                                "Range, Standard Deviation, Mean Deviation, Coefficient of Variation"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Statistics and Data Analysis, Abebe, Daniels, McKean.",
                                    "Introductory Statistics, Weiss, N.A."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Logic Gates & Boolean Algebra",
                                          "topics": [
                                                "Logic Gates: Basic & Universal, K-Maps, SOP/POS Minimization"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Combinational Circuits",
                                          "topics": [
                                                "Half/Full Adders & Subtractors, Parallel Binary Adder, MUX/DEMUX, Encoders & Decoders"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Sequential Logic Circuits",
                                          "topics": [
                                                "Latches, RS, JK, Master-Slave JK, D, T Flip-Flops, Race Around Condition"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Computer Organization & Bus System",
                                          "topics": [
                                                "Von Neumann Architecture, RISC/CISC, Instruction Formats, 16-Bit Common Bus System"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Computer System Architecture, M.M. Mano, PHI.",
                                    "Modern Digital Electronics, R.P. Jain."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Principles of OOP",
                                          "topics": [
                                                "OOP Features, Procedure vs OOP, C++ Program Structure & Compilation"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Classes, Objects & Constructors",
                                          "topics": [
                                                "Class Definition, Member Functions, Access Specifiers, Array of Objects",
                                                "Constructors: Default, Parameterized, Copy, Destructors"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Inheritance & Operator Overloading",
                                          "topics": [
                                                "Single, Multiple, Multilevel, Hierarchical, Hybrid Inheritance",
                                                "Operator Overloading: Unary & Binary Overloading Rules"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Polymorphism & File Handling",
                                          "topics": [
                                                "Virtual Functions, Pure Virtual Functions, Abstract Classes, File I/O Operations"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Object Oriented Programming with C++, E. Balagurusamy.",
                                    "Object Oriented Programming in Turbo C++, Robert Lafore."
                              ]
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
                                    {
                                          "unitNumber": "Part I",
                                          "title": "Multidisciplinary Nature & Natural Resources",
                                          "topics": [
                                                "Scope, Importance, Overexploitation of Natural Resources"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part II",
                                          "title": "Ecosystems",
                                          "topics": [
                                                "Structure, Energy Flow, Food Chains, Food Webs, Ecological Pyramids"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part III",
                                          "title": "Biodiversity & Pollution",
                                          "topics": [
                                                "Levels, Threats, Values & Conservation of Biodiversity, Air/Water/Soil/Noise Pollution"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Part IV",
                                          "title": "Social Issues & Human Population",
                                          "topics": [
                                                "Climate Change, Global Warming, Ozone Depletion, Disaster Management, Field Work"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Text Book for Environmental Studies, Bharucha, Erach, UGC."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Types of Networks & Channels",
                                          "topics": [
                                                "LAN, MAN, WAN, Topologies (Bus, Star, Ring, Mesh, Tree, Hybrid), Transmission Media, Switching Techniques"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Data Communication & Network Layer",
                                          "topics": [
                                                "Modems, Transmission Modes, MAC Sublayer (CSMA/CD), IEEE Standards (802.3, 802.4, 802.5), Routing Algorithms"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Reference Models",
                                          "topics": [
                                                "OSI vs TCP/IP Reference Models, Transmission Impairments, Multiplexing"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Data Link & Transport Layers",
                                          "topics": [
                                                "Framing, Error Control, Flow Control, TCP/UDP Protocols"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-V",
                                          "title": "Application Layer Protocols",
                                          "topics": [
                                                "Session & Presentation Layers, Cryptography, WWW, DNS, Email, FTP, HTTP"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Computer Networks, Tanenbaum, Andrew, 5th Ed.",
                                    "Data Communication and Networking, Behrouz A. Forouzan."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Python Overview & Fundamentals",
                                          "topics": [
                                                "Features, History, Environment Variables, Data Types, Operators & Input/Output"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Control Structures & Data Types",
                                          "topics": [
                                                "Loops, Decision Statements, Lists, Tuples, Sets, Dictionaries, String Methods"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Functions & Modules",
                                          "topics": [
                                                "User Defined Functions, Recursion, Modules Creation & Import, Packages"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Exceptions, Files & OOPS",
                                          "topics": [
                                                "Built-in & User Exceptions, File Read/Write Operations, Classes, Objects & Garbage Collection"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Programming in Python, Pooja Sharma, BPB.",
                                    "Core Python Programming, R. Nageswara Rao."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Arrays, Pointers & Recursion",
                                          "topics": [
                                                "Algorithms, Complexity, Arrays (1D & Multi-D), Pointers, Strings"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Stacks & Queues",
                                          "topics": [
                                                "Stack Operations, Applications, Infix to Postfix; Queues, Circular Queue, Deque, Priority Queue"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Linked Lists & Trees",
                                          "topics": [
                                                "Singly, Doubly, Circular Linked Lists; Binary Trees, BST, AVL Trees, B-Trees"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Graphs, Sorting & Hashing",
                                          "topics": [
                                                "Graph Traversals (BFS, DFS), Shortest Path, Sorting (Quick, Merge, Selection, Bubble), Hashing"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Data Structures and Algorithms Implementation through C, Brijesh Bakariya.",
                                    "Data Structures and Program Design in C, Kruse R.L."
                              ]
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
                                    {
                                          "unitNumber": "Unit I",
                                          "title": "Computer Hardware Overview",
                                          "topics": [
                                                "Hardware Components, System Modules, Peripheral Devices, Notebook vs Desktop Processors"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit II",
                                          "title": "System Setup & Booting",
                                          "topics": [
                                                "Microcomputer Assembly, System Setup, Booting Types & Configuration"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit III",
                                          "title": "Peripherals & Network Sharing",
                                          "topics": [
                                                "Printers & Scanners Working, Installation, Sharing Printers over LAN"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit IV",
                                          "title": "Troubleshooting & Motherboards",
                                          "topics": [
                                                "Memory & Hard Drive Diagnostics, Boot Failure Troubleshooting, Motherboard Selection & Replacement"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "PC Hardware: The Complete Reference, McGraw-Hill."
                              ]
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
                                    {
                                          "unitNumber": "Unit 1",
                                          "title": "Nature of Software & Models",
                                          "topics": [
                                                "Need of Software Engineering, Prescriptive Process Models, Unified Process"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit 2",
                                          "title": "System Analyst & SRS",
                                          "topics": [
                                                "SRS Properties, Functional & Non-Functional Requirements, Decision Trees/Tables, Cost Estimation"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit 3",
                                          "title": "Software Design Activities",
                                          "topics": [
                                                "Cohesion & Coupling, Structured Analysis, Function vs Object-Oriented Design"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit 4",
                                          "title": "Testing & Metrics",
                                          "topics": [
                                                "Unit, Integration, System Testing, Maintenance, Software Metrics & Measurement"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Software Engineering: A Practitioner's Approach, Pressman, 7th Ed.",
                                    "An Integrated Approach to Software Engineering, Pankaj Jalote."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "DBMS Architecture & Models",
                                          "topics": [
                                                "3-Level Architecture, Hierarchical, Network & Relational Models, ER Diagrams"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Relational Algebra, SQL & PL/SQL",
                                          "topics": [
                                                "SQL (DDL, DML, DCL), PL/SQL Cursors, Procedures, Triggers"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Normalization",
                                          "topics": [
                                                "1NF, 2NF, 3NF, BCNF, 4NF, 5NF, DKNF Dependencies"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Concurrency & Distributed DB",
                                          "topics": [
                                                "Database Recovery, Concurrency Control, Security, Distributed Databases"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "An Introduction to Database System, Bipin C. Desai.",
                                    "Database System Concepts, Silberschatz, Korth, Sudarshan."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Fundamentals & Process Management",
                                          "topics": [
                                                "OS Functions, Kernel/Shell, PCB, Schedulers, Process Synchronization",
                                                "CPU Scheduling: FCFS, SJF, Round-Robin, Multilevel Queue"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Memory Management",
                                          "topics": [
                                                "Paging, Segmentation, Virtual Memory, Demand Paging, Page Replacement"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "I/O & File Management",
                                          "topics": [
                                                "Device Drivers, Disk Storage, Directory Structures, Remote File Systems"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Advanced OS & Linux Case Study",
                                          "topics": [
                                                "Distributed, Multiprocessor, Real-Time OS, Linux Case Study"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Operating System Principles, Silberschatz & Galvin.",
                                    "Principles of Operating System, Naresh Chauhan."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Internet Basics & HTML",
                                          "topics": [
                                                "Client IP, Domains, HTML Basic Formatting Tags, Colors & Styles"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Lists, Frames, Links & Tables",
                                          "topics": [
                                                "Unordered/Ordered Lists, Adding Images, Frames, CSS, Hyperlinks, Tables (Colspan/Rowspan)"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "HTML Forms",
                                          "topics": [
                                                "Form Elements: Text, Password, Buttons, Checkbox, Radio, Select, Text Area"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "JavaScript Fundamentals",
                                          "topics": [
                                                "Variables, Operators, Loops, Functions, Strings, Arrays, Dates, Math, JSON"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Internet for Everyone, Alexis Leon.",
                                    "Fundamentals of Internet and WWW, Greenlaw & Heppe."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Introduction to PHP",
                                          "topics": [
                                                "Evolution, Comparison, Hardware/Software Req, Basic Syntax, Data Types, Operators, Scope"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Control Statements, Functions & Arrays",
                                          "topics": [
                                                "if/elseif/switch/while/for Loops, User Defined Functions, String Functions, Array Anatomy & foreach Loop"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Forms & Files",
                                          "topics": [
                                                "Superglobal Variables, Form Inputs, File Handling, Directories, File Upload/Download"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Database Connectivity with MySQL",
                                          "topics": [
                                                "RDBMS Connection, Executing DML (Insert, Update, Delete, Select) Queries"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "PHP: The Complete Reference, Steven Holzner, TMH.",
                                    "Programming PHP, Kevin Tatroe, O'Reilly."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Data Warehousing Intro",
                                          "topics": [
                                                "Operational vs Informational Data, Data Warehouse Architecture, Data Marts, Metadata"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Data Pre-processing & Schemas",
                                          "topics": [
                                                "Multidimensional Data Model, Star, Snowflake & Fact Constellation Schemas, OLAP Operations"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Data Mining & Association Rules",
                                          "topics": [
                                                "Mining Process, Attribute-Oriented Induction, Apriori Algorithm"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Classification & Clustering",
                                          "topics": [
                                                "Decision Tree Induction, Classifier Accuracy, Clustering Methods & Visualization"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Data Warehousing, Data Mining & OLAP, Berson, TMH.",
                                    "Data Mining Concepts and Techniques, Han J., Kamber M."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Java Fundamentals",
                                          "topics": [
                                                "Features, API, Data Types, String Class, Operators, Control Statements"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Classes, Objects & Inheritance",
                                          "topics": [
                                                "Constructors, Overloading, Static Members, Inheritance, Superclass Methods, Polymorphism"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Arrays, Interfaces & Exceptions",
                                          "topics": [
                                                "2D Arrays, String Tokenizer, Interfaces, Packages, Try-Catch Exception Handling"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Multithreading & Applets",
                                          "topics": [
                                                "Thread Life Cycle, Scheduler, Synchronization, Applets & File I/O Streams"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Programming with Java A Primer, E. Balagurusamy.",
                                    "Java, The Complete Reference, Herbert Schildt."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Graphic Hardware & Displays",
                                          "topics": [
                                                "Input Devices, Refresh CRT, Raster/Random Scan, Shadow Mask, Color Models (RGB/CMY), Virtual Reality"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Scan Conversions",
                                          "topics": [
                                                "Bresenham's Line & Circle Algorithms, Midpoint Ellipse Algorithm, Area Fill Techniques"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "2D Transformations & Clipping",
                                          "topics": [
                                                "Translation, Scaling, Rotation, Reflection, Shearing, Cohen-Sutherland & Liang-Barsky Line Clipping"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "3D Graphics & Projections",
                                          "topics": [
                                                "3D Transformations, Parallel & Perspective Projections, Color Shading, Morphing"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Computer Graphics, D. Hearn and M.P. Baker, PHI.",
                                    "Computer Graphics Principles & Practices, Foley, Van Dam."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "Android Overview & Architecture",
                                          "topics": [
                                                "Characteristics of Mobile Apps, Android Architecture, UI Design, Application Data Management"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Cloud Services & Hardware Integration",
                                          "topics": [
                                                "Networking, Hardware Sensors, Cloud Integration"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Enterprise & Testing",
                                          "topics": [
                                                "Performance, Scalability, Security, Testing Methodologies for Mobile Apps"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Android Project Structure",
                                          "topics": [
                                                "Directory Layout, Resources Folders, Values Folder, Android XML Layouts"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Android Studio Application Development, Belen Cruz, Packt.",
                                    "Android for Programmers, Deitel & Deitel, Prentice Hall."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "AI Problems & Knowledge Representation",
                                          "topics": [
                                                "Toy & Real World Problems (Tic-Tac-Toe, Water Jug, 8-Queens), Propositional & First Order Logic"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Uncertain Knowledge & Reasoning",
                                          "topics": [
                                                "Bayes Rule, Belief Networks, Fuzzy Sets & Fuzzy Logic, Associative Networks"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "Search Strategies",
                                          "topics": [
                                                "Uninformed (DFS, BFS, Uniform Cost) & Heuristic Search (Hill Climbing, A*, Genetic Algorithms)"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "NLP, Pattern Recognition & Expert Systems",
                                          "topics": [
                                                "Grammars, Parsing, Syntactic Classification, Speech Recognition, Expert Systems Architecture"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "Artificial Intelligence: A Modern Approach, Russel & Norvig.",
                                    "Artificial Intelligence, Elaine Rich, Kevin Knight."
                              ]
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
                                    {
                                          "unitNumber": "Unit-I",
                                          "title": "R Fundamentals & Vectors",
                                          "topics": [
                                                "R Interactive/Batch Mode, Packages, Vectors, Matrices & Arrays Operations"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-II",
                                          "title": "Lists, Data Frames & Structures",
                                          "topics": [
                                                "List Operations, Data Frames Merging, Factors, Control Statements"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-III",
                                          "title": "OOP, I/O & Strings",
                                          "topics": [
                                                "S3 vs S4 Classes, File Reading/Writing, String Functions (grep, paste, substr)"
                                          ]
                                    },
                                    {
                                          "unitNumber": "Unit-IV",
                                          "title": "Graphics & Simulation",
                                          "topics": [
                                                "3D Plots, Debugging Facilities, Random Number Generation, Linear Model Simulation"
                                          ]
                                    }
                              ],
                              "textbooks": [
                                    "The Art of R Programming, Norman Matloff.",
                                    "R Programming for Data Science, Roger D. Peng."
                              ]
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
},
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
    }
  ]
};
