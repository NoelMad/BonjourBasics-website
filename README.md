```markdown
# BonjourBasics

A beginner-friendly, interactive Progressive Web App (PWA) designed to teach foundational French from scratch. Learners can explore pronunciation guides, follow narrated video lessons, practice speaking with built-in audio tools, and test their progress with an interactive quiz.

---

## Features

- **5-Section Structured Curriculum:**
  1. **Home (`index.html`):** Overview of learning goals and site navigation.
  2. **Getting Started (`getting-started.html`):** Interactive readiness checklist with live progress tracking, French vowel lip-positioning visuals, annotated sentence anatomy diagrams, and study mindset tips.
  3. **Tutorial (`tutorial.html`):** Narrated video lesson (`french-tutorial.mp4`) alongside step-by-step lessons on greetings, numbers (1–10), days of the week, and telling time.
  4. **Practice (`practice.html`):** Auto-graded 10-question multiple-choice quiz covering greetings, numbers, days, pronouns, basic verbs (*être*, *avoir*), and silent letter rules.
  5. **Tips & Resources (`tips.html`):** Guidance on common beginner pitfalls (*faux amis*, silent consonants, noun gender) and curated external links (WordReference, Linguee, Coffee Break French, News in Slow French).
- **Built-In French Pronunciation (`Web Speech API`):** One-click `🔊 Listen` buttons on tutorial vocabulary phrases synthesize native French (`fr-FR`) audio at a beginner-friendly pace (`0.85x` speed).
- **Progressive Web App (PWA) & Offline Support:** Includes `manifest.json` and a Service Worker (`sw.js`) that caches HTML, CSS, JS, images, and video assets for offline access and standalone installation.
- **Responsive Design:** Built with Bootstrap 5.3 and custom styling (`css/style.css`).

---

## Project Structure

```text
bonjour-basics/
├── index.html                  # Landing page and section overview
├── getting-started.html        # Readiness checklist & pronunciation visuals
├── tutorial.html               # Video tutorial & interactive audio lessons
├── practice.html               # 10-question self-grading quiz
├── tips.html                   # Study tips, common traps & external resources
├── manifest.json               # PWA manifest configuration
├── sw.js                       # Service Worker for offline caching
├── README.md                   # Project documentation
├── css/
│   └── style.css               # Custom theme colors, cards, and button styles
├── js/
│   └── script.js               # Web Speech API audio, checklist counter & quiz logic
├── images/
│   ├── logo.jpg
│   ├── icon1.png               # 192x192 PWA icon
│   ├── icon2.png               # 512x512 PWA icon
│   ├── greetings-illustration.jpg
│   ├── numbers-days-illustration.jpg
│   ├── Sentence_Anatomy_Illustration.jpg
│   └── vowel-pronunciation-shape-illustration.jpg
└── videos/
    └── french-tutorial.mp4     # Narrated beginner French video lesson

```

---

## Getting Started

Because this project uses a Service Worker (`sw.js`) and the Web Speech API, it should be served over a local development server rather than opened directly via `file://`.

### Option 1: Using VS Code Live Server

1. Open the `bonjour-basics` folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and select **Open with Live Server**.

### Option 2: Using Python

```bash
cd bonjour-basics
python3 -m http.server 8000

```

Then open `http://localhost:8000` in your browser.

### Option 3: Using Node.js (`npx`)

```bash
cd bonjour-basics
npx serve .

```

---

## Technologies Used

* **HTML5 & CSS3** (Custom CSS variables & responsive flexbox layout)
* **Bootstrap 5.3.2** (via CDN)
* **Vanilla JavaScript (ES6+)**
* **Web Speech API (`window.speechSynthesis`)** for French text-to-speech
* **Service Workers & Web App Manifest** for offline PWA functionality

---

## License

© 2026 BonjourBasics — Beginner French Guide.

```

```
