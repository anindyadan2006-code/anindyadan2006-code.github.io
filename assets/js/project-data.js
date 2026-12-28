/**
 * Dynamic content for Anindya Dan's portfolio detail and focus detail pages.
 * Keeps every project and focus area self-contained for static / GitHub Pages hosting.
 */

window.ANINDYA_PROJECTS = {
  "learning-cpp": {
    title: "learning-cpp — C++ Fundamentals & Console Banking App",
    breadcrumb: "learning-cpp",
    subtitle: "My active public C++ repository covering core syntax, loops, conditionals, and a menu-driven console banking application.",
    category: "C++ · Console App",
    status: "Public Repository",
    timeline: "Dec 2026 — Present",
    role: "Author & Developer",
    repoLabel: "github.com/anindyadan2006-code/learning-cpp",
    repoUrl: "https://github.com/anindyadan2006-code/learning-cpp",
    repoButtonText: "View on GitHub",
    images: [
      { src: "assets/img/portfolio/project-cpp.jpg", alt: "learning-cpp console banking app visual" },
      { src: "assets/img/portfolio/project-c.jpg", alt: "C programming progression" }
    ],
    heading: "Transitioning from C to C++ with structured console programs",
    lead: "After spending a full semester building core intuition in C, I started learning-cpp to practice modern C++ fundamentals, clean control flow, and object-oriented thinking in public.",
    paragraphs: [
      "The centerpiece of the repository right now is banking.cpp — a 54-line menu-driven console banking program featuring a sample PIN check, starting balance, deposit, withdrawal, balance inquiry, and exit options structured with conditional branching.",
      "Alongside the banking app, the repo includes targeted exercises covering I/O streams (tut1.cpp, sum.cpp), conditionals (if_else.cpp), and all three core loop constructs (for.cpp, while.cpp, do_while.cpp), backed by a clean .gitignore excluding compiled executables and a clear README with g++ compile commands.",
      "Next up for this track: expanding the repository with OOP concepts including classes, constructors, encapsulation, inheritance, and polymorphism."
    ],
    highlights: [
      { icon: "bi-terminal", text: "7 C++ programs with clean commits" },
      { icon: "bi-bank", text: "Menu-driven banking console app" },
      { icon: "bi-globe", text: "Public & actively growing" }
    ],
    codeTitle: "Compile & Run (MinGW / g++)",
    code: "g++ banking.cpp -o banking\n./banking"
  },
  "c-programming-journey": {
    title: "c-programming-journey — 67 Curated C Programs",
    breadcrumb: "c-programming-journey",
    subtitle: "A structured archive of 67 deduplicated C programs written from August to December 2026 across 8 progressive topic modules.",
    category: "C Programming · Archive",
    status: "Currently Private",
    timeline: "Aug 2026 — Dec 2026",
    role: "Author & Developer",
    repoLabel: "anindyadan2006-code / c-programming-journey",
    repoUrl: "https://github.com/anindyadan2006-code",
    repoButtonText: "Visit GitHub Profile",
    images: [
      { src: "assets/img/portfolio/project-c.jpg", alt: "c-programming-journey repository showcase" },
      { src: "assets/img/portfolio/project-dsa.jpg", alt: "Searching and sorting visualization" }
    ],
    heading: "One semester of C programming, cleaned and organized into 8 modules",
    lead: "Over five months of first-year coursework and self-practice, I wrote over 80 C files. I audited, deduplicated, renamed typos, removed compiled .exe clutter, and organized the best 67 programs into a clean topic-based progression.",
    paragraphs: [
      "The 8 folders trace the full learning curve: 01-basics-and-control-flow (13 programs), 02-loops (8), 03-functions-and-calculators (18), 04-arrays-and-strings (11), 05-recursion-and-pointers (9), 06-searching-and-sorting (3), 07-structs-and-file-io (1 .c + student.txt/topper.txt), and 08-mini-projects (4).",
      "Standout builds include banking_system.c (switch-based console banking interface), student_topper_fileio.c (reading struct student records from file and exporting the topper), matrix_multiply.c, pointer-based recursive GCD & palindrome checks, plus bubble sort and iterative/recursive binary search.",
      "November 2026 was the peak practice month with 36 C programs completed. A full chronological WORK_LOG.md documents the entire journey."
    ],
    highlights: [
      { icon: "bi-folder2-open", text: "8 structured topic modules" },
      { icon: "bi-file-code", text: "67 curated, deduplicated .c files" },
      { icon: "bi-calendar-check", text: "36 programs shipped in Nov 2026" }
    ],
    codeTitle: "Repository Module Layout",
    code: "01-basics-and-control-flow/   (13)\n02-loops/                     (8)\n03-functions-and-calculators/ (18)\n04-arrays-and-strings/        (11)\n05-recursion-and-pointers/    (9)\n06-searching-and-sorting/     (3)\n07-structs-and-file-io/       (1 .c + 2 .txt)\n08-mini-projects/             (4)"
  },
  "leetcode": {
    title: "leetcode — DSA Solutions & Complexity Notes",
    breadcrumb: "leetcode",
    subtitle: "Tracking my Data Structures & Algorithms progress in public with clean C implementations and Big-O complexity analyses.",
    category: "DSA · Algorithms in C",
    status: "Public Repository",
    timeline: "Dec 2026 — Present",
    role: "Author & Problem Solver",
    repoLabel: "github.com/anindyadan2006-code/leetcode",
    repoUrl: "https://github.com/anindyadan2006-code/leetcode",
    repoButtonText: "View on GitHub",
    images: [
      { src: "assets/img/portfolio/project-dsa.jpg", alt: "LeetCode DSA algorithmic visualization" },
      { src: "assets/img/portfolio/project-c.jpg", alt: "C programming journey" }
    ],
    heading: "Consistent problem-solving with documented time & space complexity",
    lead: "Instead of just passing test cases and moving on, every solved problem lives in its own zero-padded folder alongside a README capturing the approach, runtime, and complexity trade-offs.",
    paragraphs: [
      "Solved so far: #1 Two Sum (Easy, C — 2 ms runtime, O(n) time, O(n) space) and #9 Palindrome Number (Easy, C — 8 ms runtime, O(log₁₀ x) time, O(1) space).",
      "Each folder follows a repeatable convention (e.g., 0001-two-sum/two_sum.c and README.md) so the repository scales cleanly as I move through arrays, hashing, two pointers, recursion, and C++ STL problems.",
      "Goal: build steady weekly momentum while sharpening edge-case thinking and low-level memory reasoning."
    ],
    highlights: [
      { icon: "bi-lightning-charge", text: "Two Sum in 2 ms — O(n) time" },
      { icon: "bi-cpu", text: "Palindrome Number — O(1) space" },
      { icon: "bi-journal-code", text: "README notes for every problem" }
    ],
    codeTitle: "Folder Convention",
    code: "leetcode/\n├── 0001-two-sum/\n│   ├── two_sum.c\n│   └── README.md\n└── 0009-palindrome-number/\n    ├── palindrome_number.c\n    └── README.md"
  },
  "computational-chemistry": {
    title: "Computational Chemistry & Python Lab Notebooks",
    breadcrumb: "computational-chemistry",
    subtitle: "Executed Google Colab and Jupyter notebooks exploring molecular structures, IR spectroscopy simulation, and analytical titration.",
    category: "Python · Jupyter Labs",
    status: "Academic Coursework",
    timeline: "Aug 2026 — Oct 2026",
    role: "Student Researcher",
    repoLabel: "Coursework Showcase (Sanitized Summary)",
    repoUrl: "https://github.com/anindyadan2006-code",
    repoButtonText: "Back to GitHub Profile",
    images: [
      { src: "assets/img/portfolio/project-chem.jpg", alt: "Computational chemistry Python visualization" },
      { src: "assets/img/portfolio/project-dsa.jpg", alt: "Data analysis visual" }
    ],
    heading: "Applying Python and scientific visualization to first-year chemistry labs",
    lead: "Alongside C and C++, my first-year SRMIST coursework gave me hands-on exposure to Python inside Google Colab / Jupyter for simulating physical and chemical phenomena.",
    paragraphs: [
      "Cheminformatics — 2D & 3D Chemical Structure Representation (Aug–Sep 2026): 17 executed code cells generating visual representations of molecular structures and exported into Python script and rendered PDFs.",
      "Hooke's Law-Based IR Spectra Simulation (Aug 2026): 5 executed code cells modeling harmonic bond vibrations and plotting simulated infrared spectral curves.",
      "Chloride Content Determination via Mohr's Method (Oct 2026): Quantitative titration analysis notebook paired with a structured lab report PDF. Private academic identifiers and Colab links are intentionally excluded from public pages."
    ],
    highlights: [
      { icon: "bi-diagram-3", text: "2D/3D molecular structure viz" },
      { icon: "bi-activity", text: "Hooke's law IR spectra simulation" },
      { icon: "bi-file-earmark-bar-graph", text: "Analytical titration lab report" }
    ],
    codeTitle: "Tools Used",
    code: "Python · Google Colab · Jupyter Notebooks\nScientific Computing & Plotting · Lab Reporting"
  }
};

window.ANINDYA_FOCUS = {
  "c-programming": {
    title: "C Programming & Fundamentals",
    lead: "Building strong low-level intuition through structured C programs — from branching and loops to pointers, structs, and file I/O.",
    description: "C was the foundation of my first six months of engineering study (Aug–Dec 2026). Writing 67 curated programs taught me how memory, control flow, modular decomposition, and compiler toolchains work under the hood.",
    image: "assets/img/portfolio/project-c.jpg",
    includes: [
      "Control flow (if-else, switch, ternary)",
      "Loops & pattern logic",
      "Modular functions & calculators",
      "1D/2D arrays, matrices & strings",
      "Recursion with pointer parameters",
      "Structs & file I/O workflows"
    ],
    steps: [
      { n: "01", title: "Break Down the Problem", desc: "Translate real-world prompts (billing, grading, banking, seat checks) into clear inputs, states, and edge cases." },
      { n: "02", title: "Write & Compile with GCC", desc: "Implement clean C source files locally in VS Code using MinGW (gcc) and test boundary conditions." },
      { n: "03", title: "Refactor & Organize", desc: "Remove duplicate drafts, fix naming typos, ignore .exe artifacts, and group files into logical topic folders." }
    ]
  },
  "cpp-oop": {
    title: "C++ & Object-Oriented Programming",
    lead: "Transitioning smoothly from procedural C into C++ fundamentals and structured Object-Oriented Design.",
    description: "In December 2026 I launched the public learning-cpp repository, starting with C++ I/O, conditionals, loops, and a console banking app rewrite. Over the coming semesters I'm expanding into full OOP concepts.",
    image: "assets/img/portfolio/project-cpp.jpg",
    includes: [
      "Standard I/O streams & syntax",
      "Control flow & loop constructs",
      "Menu-driven console applications",
      "Classes & constructors (in progress)",
      "Encapsulation & modularity",
      "Inheritance & polymorphism (next)"
    ],
    steps: [
      { n: "01", title: "Bridge from C", desc: "Rewrite familiar C problems (like the console banking menu) in idiomatic C++ to compare clarity and structure." },
      { n: "02", title: "Apply OOP Principles", desc: "Model state and behavior cleanly with classes and well-scoped methods instead of scattered variables." },
      { n: "03", title: "Build in Public", desc: "Commit incrementally to learning-cpp with clear commit messages and compile instructions in README.md." }
    ]
  },
  "dsa": {
    title: "Data Structures & Algorithms",
    lead: "Strengthening algorithmic thinking through sorting, searching, recursion, and documented LeetCode solutions.",
    description: "I track my DSA progress publicly in the leetcode repository — documenting not only the final working C code, but also runtime, approach, and Big-O time/space complexity.",
    image: "assets/img/portfolio/project-dsa.jpg",
    includes: [
      "Bubble sort & array traversal",
      "Iterative & recursive binary search",
      "Euclidean GCD & palindrome logic",
      "Hash lookup / O(n) Two Sum",
      "Time & space complexity notes",
      "Zero-padded problem archiving"
    ],
    steps: [
      { n: "01", title: "Solve Brute Force First", desc: "Verify understanding with a straightforward solution before optimizing bottlenecks." },
      { n: "02", title: "Optimize Complexity", desc: "Analyze time and space trade-offs to bring solutions down to optimal bounds (like O(n) or O(1) space)." },
      { n: "03", title: "Document Notes", desc: "Write a concise README for each solved problem so revision stays fast before exams and interviews." }
    ]
  },
  "python-labs": {
    title: "Python & Computational Science",
    lead: "Using Python and Jupyter/Colab notebooks to visualize molecular structures, spectra, and analytical chemistry data.",
    description: "My first-year coursework connected computer science with applied science — executing notebooks for cheminformatics, Hooke's law IR spectral simulation, and Mohr's method titration analysis.",
    image: "assets/img/portfolio/project-chem.jpg",
    includes: [
      "2D & 3D chemical structure representation",
      "Hooke's law IR spectra simulation",
      "1D box wavefunction visualization",
      "Analytical titration calculations",
      "Google Colab & Jupyter workflows",
      "Clean lab report generation"
    ],
    steps: [
      { n: "01", title: "Explore in Colab", desc: "Prototype scientific calculations step-by-step across executed notebook cells." },
      { n: "02", title: "Visualize Results", desc: "Inspect plotted spectra, wavefunctions, and molecular models to verify physical intuition." },
      { n: "03", title: "Sanitize & Report", desc: "Keep private roll numbers and raw Colab links out of public portfolios while presenting clear outcomes." }
    ]
  },
  "git-public": {
    title: "Git, GitHub & Building in Public",
    lead: "Turning scattered coursework into clean, documented repositories with honest progress logs and consistent commits.",
    description: "In December 2026 I consolidated six months of desktop folders into d:\\Workspace, added proper .gitignore rules, wrote repository READMEs and a profile README, and launched this portfolio.",
    image: "assets/img/profile/anindya-banner.png",
    includes: [
      "Clean .gitignore hygiene (no .exe clutter)",
      "Repository & profile README authoring",
      "Conventional commit messages",
      "Chronological WORK_LOG.md tracking",
      "Privacy audits before publishing",
      "Consistent workspace organization"
    ],
    steps: [
      { n: "01", title: "Audit & Clean", desc: "Exclude secrets, personal records, empty stubs, and compiled binaries before staging files." },
      { n: "02", title: "Structure & Document", desc: "Organize code into readable folders with a README explaining what is inside and how to run it." },
      { n: "03", title: "Commit Consistently", desc: "Work directly inside version-controlled folders so progress stays visible over time." }
    ]
  }
};
