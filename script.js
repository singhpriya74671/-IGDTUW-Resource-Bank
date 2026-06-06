/* ============================================================
   IGDTUW Resource Bank — Main Script
   ============================================================ */

/* ===== RESOURCE DATA ===== */
const resources = [
  /* ----- NOTES ----- */
  {
    id: 1,
    title: "Data Structures & Algorithms — Complete Notes",
    description: "In-depth notes covering arrays, linked lists, trees, graphs, sorting, and dynamic programming. Includes solved examples and time complexity analysis.",
    type: "notes", branch: "CSE", year: "2", subject: "Data Structures",
    date: "2024-11-20", downloads: 2340, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 2,
    title: "Operating Systems — Unit 1 to 5 Notes",
    description: "Comprehensive OS notes: process management, memory management, file systems, deadlocks, and I/O. Exam-focused with short questions.",
    type: "notes", branch: "CSE", year: "3", subject: "Operating Systems",
    date: "2024-11-15", downloads: 1890, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 3,
    title: "Database Management Systems (DBMS) Notes",
    description: "Complete DBMS notes: ER diagrams, normalization (1NF–4NF), SQL queries, transactions, concurrency control, and indexing.",
    type: "notes", branch: "CSE", year: "3", subject: "DBMS",
    date: "2024-10-30", downloads: 1650, isPopular: true, isRecent: false, link: "#"
  },
  {
    id: 4,
    title: "Computer Networks — Complete Module Notes",
    description: "All 5 modules: OSI & TCP/IP model, routing protocols, TCP/UDP, DNS, HTTP, network security. Includes labeled diagrams.",
    type: "notes", branch: "CSE", year: "4", subject: "Computer Networks",
    date: "2024-10-10", downloads: 1420, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 5,
    title: "Engineering Mathematics — II Notes",
    description: "Covers partial differential equations, Laplace transforms, Fourier series, complex analysis. Solved problems for each topic.",
    type: "notes", branch: "CSE", year: "2", subject: "Engineering Mathematics-II",
    date: "2024-11-25", downloads: 980, isPopular: false, isRecent: true, link: "#"
  },
  {
    id: 6,
    title: "Digital Electronics & Logic Design Notes",
    description: "Boolean algebra, Karnaugh maps, combinational & sequential circuits, flip-flops, counters, registers, and ADC/DAC.",
    type: "notes", branch: "ECE", year: "2", subject: "Digital Electronics",
    date: "2024-11-01", downloads: 1100, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 7,
    title: "Signals & Systems — Complete Notes",
    description: "Continuous and discrete-time signals, LTI systems, Fourier/Laplace/Z transforms, convolution, and sampling theorem.",
    type: "notes", branch: "ECE", year: "3", subject: "Signals & Systems",
    date: "2024-09-15", downloads: 875, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 8,
    title: "Machine Learning — Handwritten Notes",
    description: "Supervised & unsupervised learning, regression, classification, SVM, neural networks, decision trees, and model evaluation metrics.",
    type: "notes", branch: "IT", year: "4", subject: "Machine Learning",
    date: "2024-11-28", downloads: 1980, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 9,
    title: "Compiler Design Notes",
    description: "Lexical analysis, parsing (top-down & bottom-up), syntax-directed translation, code generation, and optimization techniques.",
    type: "notes", branch: "CSE", year: "4", subject: "Compiler Design",
    date: "2024-10-05", downloads: 760, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 10,
    title: "Power Systems — Transmission & Distribution Notes",
    description: "Transmission lines, power flow analysis, fault analysis, protection systems, load flow study, and stability analysis.",
    type: "notes", branch: "EEE", year: "3", subject: "Power Systems",
    date: "2024-11-12", downloads: 620, isPopular: false, isRecent: true, link: "#"
  },
  {
    id: 11,
    title: "Engineering Physics Notes — 1st Year",
    description: "Quantum mechanics, relativity, wave optics, lasers, superconductivity, and nanomaterials. With numerical problems and solutions.",
    type: "notes", branch: "CSE", year: "1", subject: "Engineering Physics",
    date: "2024-09-01", downloads: 1340, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 12,
    title: "Thermodynamics & Fluid Mechanics Notes",
    description: "Laws of thermodynamics, heat engines, fluid statics, Bernoulli's equation, pipe flow, and boundary layer theory.",
    type: "notes", branch: "MAE", year: "2", subject: "Thermodynamics",
    date: "2024-10-20", downloads: 540, isPopular: false, isRecent: false, link: "#"
  },

  /* ----- PYQs ----- */
  {
    id: 13,
    title: "DSA End-Semester PYQ — 2023",
    description: "Full question paper from November 2023 end-semester exam. Includes MST-II questions and expected marking scheme.",
    type: "pyq", branch: "CSE", year: "2", subject: "Data Structures",
    date: "2024-11-10", downloads: 3100, isPopular: true, isRecent: false, link: "#"
  },
  {
    id: 14,
    title: "DBMS PYQ Bundle — 2021 to 2023",
    description: "3-year bundle of end-semester DBMS papers. Includes questions on SQL, normalization, ER modeling, and transactions.",
    type: "pyq", branch: "CSE", year: "3", subject: "DBMS",
    date: "2024-11-20", downloads: 2750, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 15,
    title: "Engineering Maths PYQ — 2022 & 2023",
    description: "Previous year papers for Engineering Mathematics-I and II. Covers integration, differential equations, and transforms.",
    type: "pyq", branch: "CSE", year: "1", subject: "Engineering Mathematics",
    date: "2024-10-01", downloads: 2200, isPopular: true, isRecent: false, link: "#"
  },
  {
    id: 16,
    title: "Computer Networks PYQ — 2022, 2023",
    description: "Question papers from the last two semesters. Focus on OSI model, routing, subnetting, and transport-layer protocols.",
    type: "pyq", branch: "CSE", year: "4", subject: "Computer Networks",
    date: "2024-09-22", downloads: 1560, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 17,
    title: "Digital Electronics PYQ — 2021 to 2023",
    description: "Three years of end-semester papers for ECE/EEE students. Includes circuit design questions and boolean minimization.",
    type: "pyq", branch: "ECE", year: "2", subject: "Digital Electronics",
    date: "2024-11-05", downloads: 980, isPopular: false, isRecent: true, link: "#"
  },
  {
    id: 18,
    title: "Operating Systems PYQ — 2023",
    description: "Latest end-sem OS paper with expected answers. Covers scheduling, deadlock, memory management, and file systems.",
    type: "pyq", branch: "IT", year: "3", subject: "Operating Systems",
    date: "2024-11-25", downloads: 1820, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 19,
    title: "Power Electronics PYQ — 2022 & 2023",
    description: "Previous year papers covering rectifiers, choppers, inverters, and motor drives for EEE branch students.",
    type: "pyq", branch: "EEE", year: "4", subject: "Power Electronics",
    date: "2024-10-15", downloads: 640, isPopular: false, isRecent: false, link: "#"
  },

  /* ----- SYLLABUS ----- */
  {
    id: 20,
    title: "B.Tech CSE Syllabus — 2021 Scheme (All 4 Years)",
    description: "Complete updated syllabus for CSE branch covering all 8 semesters, subject codes, and credit structure. GGSIPU 2021 scheme.",
    type: "syllabus", branch: "CSE", year: "", subject: "All Subjects",
    date: "2024-08-01", downloads: 4200, isPopular: true, isRecent: false, link: "#"
  },
  {
    id: 21,
    title: "B.Tech IT Syllabus — 2021 Scheme (All 4 Years)",
    description: "Updated syllabus for Information Technology branch covering all semesters. Includes electives and lab details.",
    type: "syllabus", branch: "IT", year: "", subject: "All Subjects",
    date: "2024-08-01", downloads: 3100, isPopular: true, isRecent: false, link: "#"
  },
  {
    id: 22,
    title: "B.Tech ECE Syllabus — 2021 Scheme",
    description: "Complete ECE syllabus for all 8 semesters, including communication subjects, VLSI, and embedded systems electives.",
    type: "syllabus", branch: "ECE", year: "", subject: "All Subjects",
    date: "2024-08-01", downloads: 2200, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 23,
    title: "B.Tech EEE Syllabus — 2021 Scheme",
    description: "Complete EEE branch syllabus covering power systems, electrical machines, control systems, and power electronics.",
    type: "syllabus", branch: "EEE", year: "", subject: "All Subjects",
    date: "2024-08-01", downloads: 1650, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 24,
    title: "B.Tech MAE Syllabus — 2021 Scheme",
    description: "Mechanical & Automation Engineering syllabus covering thermodynamics, manufacturing, robotics, and control systems.",
    type: "syllabus", branch: "MAE", year: "", subject: "All Subjects",
    date: "2024-08-01", downloads: 920, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 25,
    title: "B.Tech Civil Engineering Syllabus — 2021 Scheme",
    description: "Civil Engineering branch syllabus with structural analysis, fluid mechanics, geotechnical, and transportation subjects.",
    type: "syllabus", branch: "Civil", year: "", subject: "All Subjects",
    date: "2024-08-01", downloads: 780, isPopular: false, isRecent: false, link: "#"
  },

  /* ----- BOOKS ----- */
  {
    id: 26,
    title: "Introduction to Algorithms — CLRS (3rd Edition)",
    description: "The bible of algorithms by Cormen, Leiserson, Rivest, and Stein. Covers sorting, graph algorithms, dynamic programming, and NP-completeness.",
    type: "books", branch: "CSE", year: "2", subject: "Algorithms",
    date: "2024-06-01", downloads: 3800, isPopular: true, isRecent: false, link: "#"
  },
  {
    id: 27,
    title: "Database System Concepts — Silberschatz (7th Ed)",
    description: "Standard reference for DBMS by Silberschatz, Korth & Sudarshan. Covers SQL, database design, transactions, and distributed databases.",
    type: "books", branch: "CSE", year: "3", subject: "DBMS",
    date: "2024-06-01", downloads: 2900, isPopular: true, isRecent: false, link: "#"
  },
  {
    id: 28,
    title: "Computer Networks — Tanenbaum (5th Ed)",
    description: "Comprehensive computer networking textbook covering physical to application layer with protocol analysis and real-world examples.",
    type: "books", branch: "CSE", year: "4", subject: "Computer Networks",
    date: "2024-07-15", downloads: 2200, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 29,
    title: "Machine Learning — Tom Mitchell",
    description: "Classic ML textbook covering decision trees, neural networks, Bayesian learning, reinforcement learning, and genetic algorithms.",
    type: "books", branch: "IT", year: "4", subject: "Machine Learning",
    date: "2024-09-10", downloads: 1750, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 30,
    title: "Signals & Systems — Oppenheim & Willsky",
    description: "Standard text for signals and systems covering continuous and discrete-time analysis, Fourier transform, and Z-transform.",
    type: "books", branch: "ECE", year: "3", subject: "Signals & Systems",
    date: "2024-07-01", downloads: 1100, isPopular: false, isRecent: false, link: "#"
  },

  /* ----- LAB FILES ----- */
  {
    id: 31,
    title: "C Programming Lab File — 1st Year CSE/IT",
    description: "Complete lab file with 20 programs: patterns, strings, arrays, pointers, file I/O, and structures. Formatted and ready to submit.",
    type: "lab", branch: "CSE", year: "1", subject: "C Programming",
    date: "2024-11-18", downloads: 2650, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 32,
    title: "Data Structures Lab File — C++ (2nd Year)",
    description: "Complete DS lab with linked list, stack, queue, binary search tree, AVL tree, and graph traversal implementations in C++.",
    type: "lab", branch: "CSE", year: "2", subject: "Data Structures",
    date: "2024-11-15", downloads: 2100, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 33,
    title: "DBMS Lab File — MySQL (3rd Year)",
    description: "All SQL queries: DDL, DML, DCL, joins, subqueries, stored procedures, triggers, and views. Sample outputs included.",
    type: "lab", branch: "CSE", year: "3", subject: "DBMS",
    date: "2024-10-22", downloads: 1780, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 34,
    title: "Digital Electronics Lab File — ECE",
    description: "Experiments on logic gates, adders, multiplexers, flip-flops, counters, and shift registers using IC chips.",
    type: "lab", branch: "ECE", year: "2", subject: "Digital Electronics",
    date: "2024-10-08", downloads: 890, isPopular: false, isRecent: false, link: "#"
  },
  {
    id: 35,
    title: "Python Lab File — IT/CSE (3rd Year)",
    description: "Python lab covering file handling, OOP, regex, NumPy, Pandas, Matplotlib, and basic ML using sklearn. 25 programs.",
    type: "lab", branch: "IT", year: "3", subject: "Python Programming",
    date: "2024-11-26", downloads: 2400, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 36,
    title: "Basic Electrical Engineering Lab — 1st Year",
    description: "EEE/Civil lab file: Ohm's law, Kirchhoff's laws, Thevenin/Norton theorem, RC circuits, and transformer experiments.",
    type: "lab", branch: "EEE", year: "1", subject: "Basic Electrical Engineering",
    date: "2024-09-05", downloads: 980, isPopular: false, isRecent: false, link: "#"
  },

  /* ----- PLACEMENT ----- */
  {
    id: 37,
    title: "Striver's DSA Sheet — 180 Problems (PDF)",
    description: "The complete Striver A2Z DSA sheet with 180 must-do problems organized by topic. Track your progress and crack any tech interview.",
    type: "placement", branch: "CSE", year: "", subject: "DSA",
    date: "2024-11-01", downloads: 5200, isPopular: true, isRecent: false, link: "#"
  },
  {
    id: 38,
    title: "System Design Interview Prep — Beginner to Advanced",
    description: "Comprehensive system design guide: scalability, load balancing, caching, databases, microservices, and case studies (Netflix, Uber, WhatsApp).",
    type: "placement", branch: "CSE", year: "", subject: "System Design",
    date: "2024-10-25", downloads: 3100, isPopular: true, isRecent: false, link: "#"
  },
  {
    id: 39,
    title: "Aptitude & Reasoning — Complete Guide",
    description: "Quantitative aptitude, logical reasoning, verbal ability, and data interpretation. Covers all major company patterns (TCS, Infosys, Wipro, etc.).",
    type: "placement", branch: "All", year: "", subject: "Aptitude",
    date: "2024-11-20", downloads: 4800, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 40,
    title: "Core CS Interview Q&A — OS, DBMS, CN, OOP",
    description: "500+ interview questions with answers for OS, DBMS, Computer Networks, and OOP concepts. Organized by topic with difficulty ratings.",
    type: "placement", branch: "CSE", year: "", subject: "Core CS",
    date: "2024-11-22", downloads: 3600, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 41,
    title: "Resume Templates for IGDTUW Students",
    description: "4 ATS-friendly resume templates for tech placements. Includes guidance on project descriptions and skill sections.",
    type: "placement", branch: "All", year: "", subject: "Resume",
    date: "2024-11-28", downloads: 4100, isPopular: true, isRecent: true, link: "#"
  },
  {
    id: 42,
    title: "Core ECE/EEE Interview Prep Pack",
    description: "Interview questions for signal processing, analog electronics, embedded systems, and power systems. With previous year recruitment questions.",
    type: "placement", branch: "ECE", year: "", subject: "Core ECE",
    date: "2024-10-18", downloads: 1200, isPopular: false, isRecent: false, link: "#"
  }
];

/* ===== SECTION FILTER STATE ===== */
const filterState = {
  notes:     { year: "", branch: "" },
  pyq:       { year: "", branch: "" },
  syllabus:  { year: "", branch: "" },
  lab:       { year: "", branch: "" },
  placement: { year: "", branch: "" },
};

/* ===== UTILITY FUNCTIONS ===== */
function getTypeIcon(type) {
  const icons = {
    notes: "fas fa-sticky-note",
    pyq: "fas fa-file-alt",
    syllabus: "fas fa-list-alt",
    books: "fas fa-book",
    lab: "fas fa-flask",
    placement: "fas fa-briefcase"
  };
  return icons[type] || "fas fa-file";
}

function getTypeLabel(type) {
  const labels = {
    notes: "Notes", pyq: "PYQ", syllabus: "Syllabus",
    books: "Book", lab: "Lab File", placement: "Placement"
  };
  return labels[type] || type;
}

function formatDownloads(count) {
  if (count >= 1000) return (count / 1000).toFixed(1) + "k";
  return count.toString();
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function isNew(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diff = (now - date) / (1000 * 60 * 60 * 24);
  return diff <= 30;
}

/* ===== RESOURCE CARD BUILDER ===== */
function buildCard(resource, animated = true) {
  const newBadge = isNew(resource.date) ? `<span class="badge badge-new">New</span>` : "";
  const popularBadge = resource.isPopular ? `<span class="badge badge-popular">&#x2605; Popular</span>` : "";
  const yearBadge = resource.year ? `<span class="badge badge-year">Year ${resource.year}</span>` : "";
  const branchBadge = resource.branch && resource.branch !== "All"
    ? `<span class="badge badge-branch">${resource.branch}</span>` : "";

  return `
    <div class="resource-card" data-id="${resource.id}" style="${animated ? `animation-delay:${Math.random() * 0.3}s` : ""}">
      <div class="resource-card-header">
        <div class="resource-type-icon type-${resource.type}">
          <i class="${getTypeIcon(resource.type)}"></i>
        </div>
        <div class="resource-badges">
          ${newBadge}${popularBadge}${branchBadge}${yearBadge}
        </div>
      </div>
      <div class="resource-card-subject">${resource.subject}</div>
      <h3 class="resource-card-title">${resource.title}</h3>
      <p class="resource-card-desc">${resource.description}</p>
      <div class="resource-card-meta">
        <span><i class="fas fa-download"></i> ${formatDownloads(resource.downloads)}</span>
        <span><i class="fas fa-calendar"></i> ${formatDate(resource.date)}</span>
        <span><i class="fas fa-tag"></i> ${getTypeLabel(resource.type)}</span>
      </div>
      <div class="resource-card-actions">
        <a href="${resource.link}" class="btn-card btn-download" onclick="handleDownload(event, ${resource.id})">
          <i class="fas fa-download"></i> Download
        </a>
        <a href="${resource.link}" class="btn-card btn-view" onclick="handleView(event, ${resource.id})">
          <i class="fas fa-eye"></i> View
        </a>
      </div>
    </div>
  `;
}

function handleDownload(e, id) {
  e.preventDefault();
  const res = resources.find(r => r.id === id);
  if (res) {
    res.downloads++;
    showToast(`Downloading "${res.title.slice(0, 40)}..."`);
  }
}

function handleView(e, id) {
  e.preventDefault();
  const res = resources.find(r => r.id === id);
  if (res) showToast(`Opening "${res.title.slice(0, 40)}..."`);
}

/* ===== POPULATE GRIDS ===== */
function populateGrid(gridId, items) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  if (items.length === 0) {
    grid.innerHTML = `<div class="empty-state"><i class="fas fa-folder-open"></i><p>No resources found. Try adjusting your filters.</p></div>`;
    return;
  }
  grid.innerHTML = items.map(r => buildCard(r)).join("");
}

function populateSectionGrid(type) {
  const gridMap = {
    notes: "notesGrid",
    pyq: "pyqGrid",
    syllabus: "syllabusGrid",
    books: "booksGrid",
    lab: "labGrid",
    placement: "placementGrid"
  };
  const gridId = gridMap[type];
  if (!gridId) return;

  let filtered = resources.filter(r => r.type === type);
  const state = filterState[type];
  if (state) {
    if (state.year)   filtered = filtered.filter(r => r.year === state.year);
    if (state.branch) filtered = filtered.filter(r => r.branch === state.branch || r.branch === "All");
  }
  populateGrid(gridId, filtered);
}

function populateCategoryCounts() {
  const types = ["notes", "pyq", "syllabus", "books", "lab", "placement"];
  types.forEach(type => {
    const el = document.getElementById(`count-${type}`);
    if (el) {
      const count = resources.filter(r => r.type === type).length;
      el.textContent = `${count} resource${count !== 1 ? "s" : ""}`;
    }
  });
}

function populateAllGrids() {
  const recent = resources.filter(r => r.isRecent).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  const popular = resources.filter(r => r.isPopular).sort((a, b) => b.downloads - a.downloads).slice(0, 6);
  populateGrid("recentGrid", recent);
  populateGrid("popularGrid", popular);

  ["notes", "pyq", "syllabus", "books", "lab", "placement"].forEach(populateSectionGrid);
  populateCategoryCounts();
}

/* ===== FILTER BUTTONS ===== */
function initFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const section = btn.dataset.section;
      const filter  = btn.dataset.filter;
      const value   = btn.dataset.value;

      // Update active button within the same group
      const groupBtns = document.querySelectorAll(
        `.filter-btn[data-section="${section}"][data-filter="${filter}"]`
      );
      groupBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      if (filterState[section]) filterState[section][filter] = value;
      populateSectionGrid(section);
    });
  });
}

/* ===== SEARCH ===== */
function initSearch() {
  const input    = document.getElementById("searchInput");
  const results  = document.getElementById("searchResults");
  const clearBtn = document.getElementById("searchClear");
  const typeEl   = document.getElementById("filterType");
  const branchEl = document.getElementById("filterBranch");
  const yearEl   = document.getElementById("filterYear");

  function doSearch() {
    const query  = input.value.trim().toLowerCase();
    const type   = typeEl.value;
    const branch = branchEl.value;
    const year   = yearEl.value;

    if (!query && !type && !branch && !year) {
      results.classList.add("hidden");
      results.innerHTML = "";
      return;
    }

    let filtered = resources.filter(r => {
      const matchQuery = !query ||
        r.title.toLowerCase().includes(query) ||
        r.description.toLowerCase().includes(query) ||
        r.subject.toLowerCase().includes(query) ||
        r.branch.toLowerCase().includes(query) ||
        r.type.toLowerCase().includes(query);
      const matchType   = !type   || r.type === type;
      const matchBranch = !branch || r.branch === branch || r.branch === "All";
      const matchYear   = !year   || r.year === year;
      return matchQuery && matchType && matchBranch && matchYear;
    });

    results.classList.remove("hidden");
    if (filtered.length === 0) {
      results.innerHTML = `
        <p class="search-result-info">No results found for your search.</p>
        <div class="resources-grid">
          <div class="empty-state"><i class="fas fa-search"></i><p>Try different keywords or adjust filters.</p></div>
        </div>`;
      return;
    }

    results.innerHTML = `
      <p class="search-result-info">Found <strong>${filtered.length}</strong> result${filtered.length !== 1 ? "s" : ""}</p>
      <div class="resources-grid">${filtered.map(r => buildCard(r, false)).join("")}</div>
    `;

    results.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  input.addEventListener("input", doSearch);
  typeEl.addEventListener("change", doSearch);
  branchEl.addEventListener("change", doSearch);
  yearEl.addEventListener("change", doSearch);

  clearBtn.addEventListener("click", () => {
    input.value = "";
    typeEl.value = "";
    branchEl.value = "";
    yearEl.value = "";
    results.classList.add("hidden");
    results.innerHTML = "";
  });
}

/* ===== DARK / LIGHT MODE ===== */
function initTheme() {
  const toggle   = document.getElementById("themeToggle");
  const icon     = document.getElementById("themeIcon");
  const html     = document.documentElement;

  const saved = localStorage.getItem("theme") || "light";
  applyTheme(saved);

  toggle.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
  }
}

/* ===== NAVBAR ===== */
function initNavbar() {
  const navbar    = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks  = document.getElementById("navLinks");
  const links     = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
    highlightNavLink();
  });

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  links.forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("open");
    });
  });

  function highlightNavLink() {
    const sections = document.querySelectorAll("section[id], div[id='home']");
    let current = "";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }
}

/* ===== SMOOTH SCROLL ===== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

/* ===== SCROLL TO TOP ===== */
function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 400);
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ===== STAT COUNTER ANIMATION ===== */
function initCounters() {
  const counters = document.querySelectorAll(".stat-number[data-target]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      const duration = 1500;
      const step = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target.toLocaleString("en-IN");
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current).toLocaleString("en-IN");
        }
      }, 16);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ===== REVEAL ON SCROLL ===== */
function initReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  reveals.forEach(el => observer.observe(el));
}

/* ===== CONTACT FORM ===== */
function initContactForm() {
  const form    = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Sending...`;
    btn.disabled = true;

    setTimeout(() => {
      success.classList.remove("hidden");
      form.reset();
      btn.innerHTML = `<i class="fas fa-paper-plane"></i> Send Message`;
      btn.disabled = false;
      setTimeout(() => success.classList.add("hidden"), 5000);
    }, 1200);
  });
}

/* ===== TOAST NOTIFICATION ===== */
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ===== FOOTER YEAR ===== */
function setFooterYear() {
  const el = document.getElementById("footerYear");
  if (el) el.textContent = new Date().getFullYear();
}

/* ===== INIT ===== */
document.addEventListener("DOMContentLoaded", () => {
  populateAllGrids();
  initFilters();
  initSearch();
  initTheme();
  initNavbar();
  initSmoothScroll();
  initScrollTop();
  initCounters();
  initReveal();
  initContactForm();
  setFooterYear();
});
