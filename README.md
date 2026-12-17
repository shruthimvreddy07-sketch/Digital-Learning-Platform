# Digital Learning Platform

**Digital Learning Platform** is a responsive web application built with vanilla **HTML, CSS, and JavaScript** for government school students and teachers. It features a clean **green, white, and blue** educational theme, interactive lessons with audio read-aloud, downloadable PDF study materials, auto-scoring quizzes, and browser `localStorage` persistence for demo authentication and student progress.

## Key Features

- **11 Complete Functional Views**:
  - **Home**: Hero overview, curriculum highlights, and quick navigation to subjects, login, and quizzes.
  - **About**: Educational mission, architecture & privacy overview, and teacher/student FAQ.
  - **Student Login & Registration**: Demo authentication stored in `localStorage` (explicitly marked **not production-secure**), plus 1-click Demo Student and Demo Teacher sign-in buttons.
  - **Student Dashboard**: Personalized KPIs, subject progress bars, recent quiz scores, and teacher announcements.
  - **Subjects**: Mathematics, Science, English, and Social Studies with grade filters and direct links to lessons, PDFs, and quizzes.
  - **Lessons**: 12 structured lessons (plus teacher-added custom lessons) with worked practical examples, quick concept checks, Text-to-Speech (*Read Aloud*), and *Mark Lesson Complete*.
  - **Study Materials**: 8 downloadable PDF study sheets (`materials/*.pdf`) with an in-app PDF preview modal and direct download buttons.
  - **Quiz Center**: 8 interactive quizzes (40 total questions) with question palette, countdown timer, automatic scoring, and detailed answer explanations.
  - **Progress Tracking**: Subject mastery breakdown, completed lessons log, complete quiz history, and JSON export.
  - **Teacher Dashboard**: Classroom KPIs, student progress roster with search/grade filter, student inspection & remark modal, CSV report export, and a form to publish custom lessons or announcements.
- **Persistence (`localStorage` only)**:
  - Stores demo user accounts, active demo login session, student lesson completions, quiz attempts, and teacher-published announcements/lessons in `localStorage`.

## Project Structure

```text
learning platform/
├── index.html               # Semantic application shell & all 11 views
├── style.css                # Responsive green, white & blue educational theme
├── script.js                # Router, localStorage persistence, Quiz Engine, Auth & Dashboards
├── README.md                # Documentation & setup instructions
├── icons/
│   └── icon.svg             # Vector logo
└── materials/
    ├── math-fractions-decimals.pdf
    ├── math-geometry-mensuration.pdf
    ├── science-photosynthesis-nutrition.pdf
    ├── science-force-motion-energy.pdf
    ├── english-grammar-comprehension.pdf
    ├── english-letter-paragraph-writing.pdf
    ├── social-indian-constitution-civics.pdf
    └── social-agriculture-water-conservation.pdf
```

## Demo Credentials

> **Security Notice:** Demo authentication uses browser `localStorage` for demonstration only and is **not production-secure**.

- **Demo Student**: Roll No `STU-101` / Passcode `learn123` (Aarav Patel, Class 8)
- **Demo Teacher**: ID `TCH-01` / Passcode `teach123` (Sunita Verma)

## Running Locally

Open [index.html](index.html) via any static HTTP server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in Chrome, Edge, or Firefox.
YOU CAN CHECK THE LIVE WEBSITE HERE-https://shruthimvreddy07-sketch.github.io/Digital-Learning-Platform/

