# ResumeCraft AI 🚀

Build ATS-Friendly Professional Resumes in Minutes. ResumeCraft AI is a modern, responsive, and completely free online resume builder. It enables candidates to write, preview, customize, and download high-quality resumes without subscription paywalls or premium gates.

---

## 📌 About This Project

**This project was built as part of the Digital Heroes Developer Trial Task.** It serves as a fully responsive, modern web application showcase demonstrating high-fidelity frontend execution, state synchronization, dynamic client-side PDF downloads, and custom ATS analyzer scoring configurations.

Live Demo Link: [https://resumecraft-ai.vercel.app](https://resumecraft-ai.vercel.app)

---

## Key Features

- **Personalized Editor Form**: Collects contact details, location, professional summaries, education, experience bullet points, certifications, and achievements.
- **ATS Score Audit**: A real-time grader calculating scores out of 100 based on standard industry criteria (missing sections, summary lengths, profile details, and keyword density).
- **Four Standard Templates**: Instantly switchable layouts:
  - **Modern**: Clean geometric typography with indigo highlights.
  - **Minimal**: Classic serif headers with high whitespace margins.
  - **Corporate**: Traditional institutional double-line dividers.
  - **Creative**: Highlighting details and skills in a prominent sidebar.
- **Offline Auto-Save**: Syncs workspace inputs directly to local browser storage, restoring them on refresh without server databases.
- **High-Fidelity PDF Exports**: Dynamically loads `html2pdf.js` on the client side to download clean PDFs, print using custom print styles, or copy raw markdown text.
- **Digital Heroes Footer**: Satisfies all branding specifications with direct external tab redirects.

---

## Technology Stack

- **Core**: Next.js (App Router), React, TypeScript
- **Styling**: Tailwind CSS, CSS Variables (for Light/Dark mode support)
- **State Management**: Zustand
- **Forms**: React Hook Form, Zod
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Exporting**: `html2pdf.js` (dynamic client-side load)

---

## Folder Structure

```
├── public/                 # Static assets (Favicons, screenshots)
├── src/
│   ├── app/                # Page Routing & Layouts
│   │   ├── about/          # About page
│   │   ├── ats-checker/    # ATS audit dashboard
│   │   ├── builder/        # Workspace split-screen editor
│   │   ├── templates/      # Browse designs page
│   │   ├── globals.css     # CSS themes and print media overrides
│   │   └── layout.tsx      # Root providers wrapper
│   ├── components/         # Modular React components
│   │   ├── ui/             # shadcn card, input, accordion, etc.
│   │   ├── ATSAnalyzer.tsx # Live ATS score calculation card
│   │   ├── Footer.tsx      # Mandatory Digital Heroes footer
│   │   ├── Header.tsx      # Glassmorphic header & dark mode button
│   │   ├── ResumeForm.tsx  # Grouped field inputs
│   │   ├── ResumePreview.tsx # Switchable print templates
│   │   └── Toolbar.tsx     # Action panel buttons (PDF, copy, print)
│   ├── lib/
│   │   ├── ats.ts          # ATS keyword scan algorithms
│   │   └── utils.ts        # shadcn tailwind class mixers
│   ├── store/
│   │   └── useResumeStore.ts # Zustand local storage synchronizer
│   └── types/
│       └── resume.ts       # TypeScript interface schemas
```

---

## Local Installation

To build and run ResumeCraft AI locally:

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/deepanshubhalia/resume-craft-ai.git
   cd resume-craft-ai
   ```

2. **Install Dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3002](http://localhost:3002) in your browser.

4. **Production Build**:
   ```bash
   npm run build
   npm run start
   ```

---

## Deployment Steps (Vercel)

ResumeCraft AI runs entirely client-side, making it perfect for **Vercel's Hobby Free Plan** with zero server costs:

1. **Push to GitHub**:
   Commit and push the workspace changes to your public GitHub repository.

2. **Connect to Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com).
   - Click **Add New** > **Project**.
   - Import your `resume-craft-ai` GitHub repository.

3. **Deploy Configuration**:
   - Framework Preset: **Next.js**
   - Build Command: `next build`
   - Output Directory: `.next`
   - Click **Deploy**.

---

## Screenshots Section

*Optional placeholder for visual UI mockups. Captures from the builder dashboard, templates gallery, and ATS auditing report.*

1. **Workspace Editor Dashboard**: `public/screenshots/workspace.png`
2. **Templates Gallery**: `public/screenshots/templates.png`
3. **ATS Diagnostics Checker**: `public/screenshots/ats-checker.png`

---

## Author Information

- **Author**: Deepanshu Bhalia
- **Email**: [deepanshubhalia1234@gmail.com](mailto:deepanshubhalia1234@gmail.com)
- **Built for**: Digital Heroes Developer Trial Task ([https://digitalheroesco.com](https://digitalheroesco.com))
