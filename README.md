# Epistola — Premium Interactive Academic Correspondence Portal

**Epistola** is an ultra-premium, interactive academic correspondence viewer developed for the **University of Awesome (UoA)**. This portal displays formal admissions and research correspondence from **Dr. Eleanor Gaye** of the UoA Science Faculty to applicant **Miss Eileen Dover**, fulfilling the MDN Web Docs "Marking up a letter" learning objectives with a premium visual design and high-end interactivity.

---

## 🎨 Premium Visual Design System

To avoid the generic, flat look typical of web templates, Epistola implements a custom dual-theme design system:

### 1. Academic Ivory (Light Theme - Default)
*   **Design Intent:** Replicates the tactile sensation of reading a physical letter printed on high-grade cotton archival paper.
*   **Color Palette:**
    *   `Background:` Warm Ivory (`hsl(38, 40%, 95%)`)
    *   `Parchment:` Alabaster White (`hsl(0, 0%, 100%)`)
    *   `Typography:` Charcoal Ink (`hsl(210, 20%, 15%)`)
    *   `Accents:` Gilded Amber/Gold (`hsl(35, 65%, 42%)`)
*   **Typography:** Set in elegant **Playfair Display** for headings, and highly readable **Lora** for body paragraphs, conveying formal academic tone.

### 2. Observatory Dark (Dark Theme)
*   **Design Intent:** Recalls an astronomical research lab or observatory terminal.
*   **Color Palette:**
    *   `Background:` Obsidian Space (`hsl(222, 28%, 7%)`)
    *   `Parchment:` Deep Slate (`hsl(222, 20%, 16%)`)
    *   `Typography:` Ice Blue (`hsl(210, 25%, 90%)`)
    *   `Accents:` Luminous Teal (`hsl(175, 75%, 45%)`)
*   **Typography:** Employs sleek **Outfit** headings paired with serif body elements to provide modern readability on dark displays.

---

## ⚙️ Interactive Features

Epistola goes far beyond a static web page by including:
*   **Web Audio API Synthesizer:** Real synthesized tones are generated in real-time when interacting with theme controls, clicking play/pause, or hovering over annotations.
*   **Mock Audio Readout Widget:** Displays simulated playback state of an audio version of the letter, complete with interactive soundwave animators.
*   **Dynamic Sidebar Annotations:** Hovering or tapping on chemical formulas (`H2O`, `C14H12O3`) or abbreviations (`PhD`, `HTML`, `CSS`, `BCE`, `Esq.`) displays structural descriptions in the sidebar dashboard panel.
*   **Interactive Reply Composer:** A custom drafting card that allows Eileen Dover to write back. Features dynamic character counting, start semester selector, and secure submission simulation with success chimes.
*   **Advanced Print Stylesheet:** Custom `@media print` directives remove all sidebar panels, theme controls, and digital widgets to format the letter beautifully as a real physical paper document on standard A4 paper.

---

## 🏛️ Semantic HTML Markup Implemented

This project adheres perfectly to semantic HTML standards, employing the following structure:
*   `<address>` for contact info columns (Sender & Recipient).
*   `<time>` with `datetime` attributes (e.g., `<time datetime="2016-01-20">`) for machine-readable dates.
*   `<abbr>` for academic and technical abbreviations (e.g., `PhD`, `HTML`, `CSS`, `BCE`, `Esq.`).
*   `<sub>` and `<sup>` for scientific chemical formulas ($H_2O$, $C_{14}H_{12}O_{3}$) and exponents ($3 \times 10^3$).
*   `<ol>` and `<ul>` for prioritizing topics and listing semester dates.
*   `<dl>`, `<dt>`, and `<dd>` for defining Dr. Gaye's favorite exotic tribal dances.
*   `<q>` and `<cite>` for formatting the official university motto and its source.

---

## 🚀 How to Run Locally

1.  Open the workspace directory in your preferred local environment.
2.  Serve the folder using a local web server (e.g. VS Code Live Server, Python `http.server`, or Node's `serve`).
3.  Open `index.html` in any modern web browser.
4.  To test the print layout, press `Ctrl + P` (or `Cmd + P` on macOS) to review the print stylesheet preview.
