/**
 * Anindya Dan — Interactive Portfolio Enhancements
 * Works identically on local file:// and GitHub Pages (zero backend required).
 */

(function () {
  "use strict";

  /* -------------------------------------------------------------------
   * 1. Scroll Progress Bar
   * ------------------------------------------------------------------- */
  const progressBar = document.getElementById("scroll-progress");
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("load", updateProgress);
  }

  /* -------------------------------------------------------------------
   * 2. Hero Rotating Role Ticker (Typewriter)
   * ------------------------------------------------------------------- */
  const tickerEl = document.getElementById("role-ticker-text");
  if (tickerEl) {
    const phrases = [
      "building console apps in C & C++",
      "solving DSA on LeetCode in C",
      "learning OOP fundamentals in public",
      "B.Tech CSE (AI & ML) '30 @ SRMIST"
    ];
    let pIdx = 0;
    let cIdx = 0;
    let deleting = false;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      tickerEl.textContent = phrases[0];
    } else {
      const tick = () => {
        const current = phrases[pIdx];
        if (!deleting) {
          cIdx++;
          tickerEl.textContent = current.slice(0, cIdx);
          if (cIdx === current.length) {
            deleting = true;
            return setTimeout(tick, 1800);
          }
          return setTimeout(tick, 52);
        } else {
          cIdx--;
          tickerEl.textContent = current.slice(0, cIdx);
          if (cIdx === 0) {
            deleting = false;
            pIdx = (pIdx + 1) % phrases.length;
            return setTimeout(tick, 320);
          }
          return setTimeout(tick, 28);
        }
      };
      tick();
    }
  }

  /* -------------------------------------------------------------------
   * 3. Cursor Spotlight Hover Glow on Cards
   * ------------------------------------------------------------------- */
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  /* -------------------------------------------------------------------
   * 4. Interactive Developer Terminal
   * ------------------------------------------------------------------- */
  const termOutput = document.getElementById("terminal-output");
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");

  const COMMANDS = {
    help: () =>
      `Available commands: <span class="term-hi">whoami</span>, <span class="term-hi">stats</span>, <span class="term-hi">projects</span>, <span class="term-hi">skills</span>, <span class="term-hi">goals</span>, <span class="term-hi">contact</span>, <span class="term-hi">clear</span>`,
    whoami: () =>
      `Anindya Dan — B.Tech CSE (AI & ML) '30 @ SRMIST Kattankulathur\nAdmitted via SRMJEEE 2026 Phase I (All-India Rank 1535)\nLocation: Chennai, Tamil Nadu, India (IST · UTC+05:30)`,
    stats: () =>
      `Coding Log (Jul–Dec 2026):\n  • 67 curated C programs across 8 modules (peak: 36 in Nov)\n  •  7 C++ programs in learning-cpp (console banking app)\n  •  2 LeetCode solved in C (Two Sum: 2 ms O(n), Palindrome: 8 ms O(1))\n  •  3 executed Computational Chemistry Python/Colab notebooks`,
    projects: () =>
      `1. <span class="term-hi">learning-cpp</span>            [Public]   C++ fundamentals & console banking app\n2. <span class="term-hi">c-programming-journey</span>   [Private]  67 curated C programs (8 topic folders)\n3. <span class="term-hi">leetcode</span>                [Public]   C solutions with Big-O README notes\n4. <span class="term-hi">Comp. Chemistry Labs</span>    [Course]   2D/3D viz, IR spectra, Mohr's method`,
    skills: () =>
      `Languages : C, C++, Python (Jupyter / Colab)\nFocus     : OOP, DSA, Problem Solving, Clean Documentation\nTools     : VS Code, MinGW (gcc/g++), Git & GitHub`,
    goals: () =>
      `2027 Roadmap:\n  → Expand learning-cpp with classes, inheritance & polymorphism\n  → Build weekly LeetCode streak & move DSA practice into C++\n  → Keep committing cleanly from d:\\Workspace`,
    contact: () =>
      `Email    : anindyadan2006@gmail.com\nGitHub   : https://github.com/anindyadan2006-code\nLinkedIn : https://www.linkedin.com/in/anindya-dan-ab7949312/`
  };

  function runTerminalCmd(raw) {
    if (!termOutput) return;
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      termOutput.innerHTML = "";
      return;
    }

    const line = document.createElement("div");
    line.className = "term-line";
    const safeCmd = raw.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const response = COMMANDS[cmd]
      ? COMMANDS[cmd]()
      : `Command not found: <span class="term-hi">${safeCmd}</span>. Type <span class="term-hi">help</span> for available commands.`;
    line.innerHTML = `<span class="term-prompt">anindya@srmist:~$</span> <span class="term-cmd">${safeCmd}</span><span class="term-out">${response}</span>`;
    termOutput.appendChild(line);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  if (termForm && termInput) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTerminalCmd(termInput.value);
      termInput.value = "";
    });
  }

  document.querySelectorAll(".term-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd");
      document.querySelectorAll(".term-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      runTerminalCmd(cmd);
    });
  });

  /* -------------------------------------------------------------------
   * 5. Interactive 6-Month Coding Activity Chart
   * ------------------------------------------------------------------- */
  const activityCols = document.querySelectorAll(".activity-col");
  const activityDetail = document.getElementById("activity-detail");
  if (activityCols.length && activityDetail) {
    const MONTHS = {
      aug: { title: "August 2026", summary: "Created GitHub account, set up VS Code & MinGW (gcc/g++), wrote first C program, and executed 2 computational chemistry Colab notebooks." },
      sep: { title: "September 2026", summary: "25 C programs (conditionals, switch, loops, modular functions, console banking system in C) + exported cheminformatics Python script." },
      oct: { title: "October 2026", summary: "7 C programs (tiered billing, early recursion, array search) + Mohr's method titration Colab notebook & lab report PDF." },
      nov: { title: "November 2026 (Peak!)", summary: "36 C programs — 1D/2D arrays, matrix multiply, string logic, pointer-based GCD/palindrome recursion, and iterative binary search." },
      dec: { title: "December 2026", summary: "11 C programs (structs + file I/O, bubble sort, recursive binary search) + 7 C++ programs (learning-cpp) + 2 LeetCode solutions + GitHub Launch." },
      jul: { title: "July 2026", summary: "Academic onboarding for B.Tech CSE (AI & ML) at SRMIST Kattankulathur — ready to start coding in August." }
    };

    const selectMonth = (col) => {
      const key = col.getAttribute("data-month");
      const info = MONTHS[key];
      if (!info) return;
      activityCols.forEach((c) => c.classList.remove("active"));
      col.classList.add("active");
      activityDetail.innerHTML = `<div><strong>${info.title}:</strong> ${info.summary}</div>`;
    };

    activityCols.forEach((col) => {
      col.addEventListener("mouseenter", () => selectMonth(col));
      col.addEventListener("click", () => selectMonth(col));
    });
  }

  /* -------------------------------------------------------------------
   * 6. Portfolio Filter Tabs
   * ------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll("#portfolio .case");
  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        projectCards.forEach((card) => {
          const tags = (card.getAttribute("data-tags") || "").split(" ");
          const show = filter === "all" || tags.includes(filter);
          card.classList.toggle("is-hidden", !show);
        });

        if (window.AOS && typeof window.AOS.refresh === "function") {
          window.AOS.refresh();
        }
      });
    });
  }

  /* -------------------------------------------------------------------
   * 7. IDE Quick-Preview Modal (Real Code Snippets)
   * ------------------------------------------------------------------- */
  const modalBackdrop = document.getElementById("ide-modal-backdrop");
  const modalFilename = document.getElementById("ide-modal-filename");
  const modalDesc = document.getElementById("ide-modal-desc");
  const modalCode = document.getElementById("ide-modal-code");
  const modalMeta = document.getElementById("ide-modal-meta");
  const modalLink = document.getElementById("ide-modal-link");
  const modalCopy = document.getElementById("ide-modal-copy");
  const modalClose = document.getElementById("ide-modal-close");

  const PREVIEWS = {
    "learning-cpp": {
      file: "learning-cpp / banking.cpp",
      desc: "Excerpt from Anindya's real menu-driven C++ console banking program (54 lines, public repo).",
      meta: "C++ · Public · g++ banking.cpp -o banking",
      url: "https://github.com/anindyadan2006-code/learning-cpp",
      linkText: "Open on GitHub →",
      code: `#include<iostream>
using namespace std;

int main(){
    int x, y = 50000, z = 12345678, a, b;
    cout << "welcome our bank.\\n"
         << "which you want?\\n"
         << "1.deposit\\n2.withdraw\\n"
         << "3.balance" << endl << "4.exit" << endl;
    cout << "choose 1,2,3,4 as options:\\n";
    cin >> x;

    if (x == 1) {
        // deposit flow with sample PIN check
        ...
    } else if (x == 2) {
        // withdraw flow with balance validation
        ...
    } else if (x == 3) {
        // balance inquiry flow
        ...
    }
    return 0;
}`
    },
    "leetcode": {
      file: "leetcode / 0001-two-sum / two_sum.c",
      desc: "Real open-addressing hash table solution in C with Knuth hashing & linear probing — 2 ms runtime, O(n) time, O(n) space.",
      meta: "C · Public · Runtime: 2 ms · O(n) Time / O(n) Space",
      url: "https://github.com/anindyadan2006-code/leetcode",
      linkText: "Open on GitHub →",
      code: `typedef struct {
    long long key;
    int index;
    int used;
} TwoSumEntry;

static int hashIndex(long long key, int capacity) {
    unsigned long long h = (unsigned long long)key;
    h ^= h >> 16;
    h *= 2654435761ULL;
    return (int)(h & (unsigned long long)(capacity - 1));
}

int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    int capacity = 16;
    while (capacity < numsSize * 2) capacity <<= 1;

    TwoSumEntry* table = calloc((size_t)capacity, sizeof(TwoSumEntry));
    for (int i = 0; i < numsSize; i++) {
        long long complement = (long long)target - nums[i];
        int pos = hashIndex(complement, capacity);
        while (table[pos].used) {
            if (table[pos].key == complement) {
                int* result = malloc(2 * sizeof(int));
                result[0] = table[pos].index;
                result[1] = i;
                *returnSize = 2;
                free(table);
                return result;
            }
            pos = (pos + 1) & (capacity - 1);
        }
        int ins = hashIndex(nums[i], capacity);
        while (table[ins].used) ins = (ins + 1) & (capacity - 1);
        table[ins] = (TwoSumEntry){ nums[i], i, 1 };
    }
    free(table);
    *returnSize = 0;
    return NULL;
}`
    },
    "c-programming-journey": {
      file: "c-programming-journey / TREE.txt",
      desc: "Curated structure of 67 deduplicated C programs written between August and December 2026 (duplicate drafts & 78+ .exe binaries removed).",
      meta: "C · Currently Private · 8 Topic Modules · Peak: 36 files (Nov)",
      url: "portfolio-details.html?project=c-programming-journey",
      linkText: "Full Breakdown →",
      code: `c-programming-journey/
├── 01-basics-and-control-flow/    (13 programs)
├── 02-loops/                      ( 8 programs)
├── 03-functions-and-calculators/  (18 programs)
├── 04-arrays-and-strings/         (11 programs)
├── 05-recursion-and-pointers/     ( 9 programs — GCD, palindrome, reverse)
├── 06-searching-and-sorting/      ( 3 programs — bubble sort, binary search)
├── 07-structs-and-file-io/        ( 1 .c + student.txt / topper.txt)
├── 08-mini-projects/              ( 4 programs — banking, canteen, exam hall, hotel)
├── .gitignore
├── README.md
└── WORK_LOG.md`
    },
    "computational-chemistry": {
      file: "comp-chem-labs / SUMMARY.md",
      desc: "Summary of executed Python / Google Colab scientific notebooks from first-year SRMIST coursework (private IDs & Drive links excluded).",
      meta: "Python · Jupyter / Colab · Aug–Oct 2026",
      url: "portfolio-details.html?project=computational-chemistry",
      linkText: "View Summary →",
      code: `1. Cheminformatics — 2D & 3D Chemical Structures (Aug–Sep 2026)
   • 17 executed code cells, 14 rendered outputs
   • Molecular visualization exported to .py and PDF reports

2. Hooke's Law IR Spectra Simulation (Aug 2026)
   • 5 executed code cells modeling harmonic bond vibrations
   • Simulated infrared transmittance curve visualization

3. Chloride Content — Mohr's Method Titration (Oct 2026)
   • Quantitative titration analysis notebook
   • Paired with a structured lab report PDF`
    }
  };

  function closeIdeModal() {
    if (modalBackdrop) modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".preview-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-preview");
      const data = PREVIEWS[key];
      if (!data || !modalBackdrop) return;
      modalFilename.textContent = data.file;
      modalDesc.textContent = data.desc;
      modalCode.textContent = data.code;
      modalMeta.textContent = data.meta;
      modalLink.href = data.url;
      modalLink.textContent = data.linkText;
      if (data.url.startsWith("http")) {
        modalLink.setAttribute("target", "_blank");
        modalLink.setAttribute("rel", "noopener noreferrer");
      } else {
        modalLink.removeAttribute("target");
      }
      modalBackdrop.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeIdeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeIdeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeIdeModal();
  });

  if (modalCopy && modalCode) {
    modalCopy.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(modalCode.textContent).then(() => {
          modalCopy.innerHTML = '<i class="bi bi-check2"></i> Copied';
          setTimeout(() => {
            modalCopy.innerHTML = '<i class="bi bi-clipboard"></i> Copy';
          }, 1800);
        }).catch(() => {});
      }
    });
  }

  /* -------------------------------------------------------------------
   * 8. Detail Page Code Copy Button
   * ------------------------------------------------------------------- */
  const pdCopyBtn = document.getElementById("pd-copy-code");
  const pdCodeEl = document.getElementById("pd-code");
  if (pdCopyBtn && pdCodeEl) {
    pdCopyBtn.addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pdCodeEl.textContent).then(() => {
          pdCopyBtn.innerHTML = '<i class="bi bi-check2"></i> Copied';
          setTimeout(() => {
            pdCopyBtn.innerHTML = '<i class="bi bi-clipboard"></i> Copy';
          }, 1800);
        }).catch(() => {});
      }
    });
  }

  /* -------------------------------------------------------------------
   * 9. Live Chennai (IST) Clock
   * ------------------------------------------------------------------- */
  const clockEl = document.getElementById("ist-clock-time");
  if (clockEl) {
    const updateClock = () => {
      try {
        const now = new Date();
        const fmt = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
        });
        clockEl.textContent = fmt.format(now);
      } catch {
        clockEl.textContent = "IST · UTC+05:30";
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* -------------------------------------------------------------------
   * 10. Copy Email + Mailto Contact Form + Print Profile Button
   * ------------------------------------------------------------------- */
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const email = "anindyadan2006@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          copyBtn.innerHTML = '<i class="bi bi-check2"></i> <span>Copied!</span>';
          setTimeout(() => {
            copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> <span>Copy Email Address</span>';
          }, 2000);
        }).catch(() => {});
      }
    });
  }

  const form = document.getElementById("contact-mailto-form");
  const status = document.getElementById("contact-status");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const subject = document.getElementById("contact-subject").value.trim();
      const message = document.getElementById("contact-message").value.trim();
      const body = `Hi Anindya,\n\n${message}\n\n— ${name} (${email})`;
      window.location.href = `mailto:anindyadan2006@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (status) {
        status.textContent = "Opening your email app with your message pre-filled. You can also copy anindyadan2006@gmail.com above.";
        status.style.display = "block";
      }
    });
  }

  const printBtn = document.getElementById("print-profile-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
})();
