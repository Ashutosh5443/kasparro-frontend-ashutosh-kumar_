# Kasparro Frontend Engineering Assignment

This repository contains my submission for the **Kasparro Frontend Engineering Assignment**.

The project demonstrates how a modern frontend system can model, visualize, and explain an **AI-native product** — specifically an **Answer Engine Optimization (AEO)** platform designed for AI-first search systems such as ChatGPT, Gemini, and Perplexity.

---

## 🚀 Tech Stack

- **Next.js 16 (App Router)**
- **TypeScript**
- **Tailwind CSS (v4)**
- **Zustand** for state management
- **Lucide React** for icons

---

## 📁 Folder Structure

app/
├─ layout.tsx # Root layout (Navbar, global styles)
├─ page.tsx # Marketing homepage
├─ about/ # About page
├─ platform/ # Product overview
└─ app/ # Authenticated product area
├─ layout.tsx # Dashboard shell (Sidebar)
├─ dashboard/ # Brand overview & metrics
├─ audit/ # AI audit modules (core product)
└─ architecture/ # System architecture explanation

components/
├─ layout/ # Navbar, Sidebar
└─ common/ # Reusable UI components

data/
├─ brands.ts # Mocked brand data
└─ auditModules.ts # 7 AI audit modules (PDF compliant)

store/
├─ brandStore.ts # Selected brand state
└─ auditStore.ts # Selected audit module state

types/
├─ brand.ts # Brand data model
└─ audit.ts # Audit module data model

yaml
Copy code

This structure cleanly separates:
- **Layouts vs Pages**
- **UI vs Data**
- **State vs Presentation**

---

## 🧠 Why Zustand?

Zustand was chosen because:

- Minimal API and low boilerplate
- Ideal for **local UI state** (selected brand, selected module)
- No provider nesting or complex reducers
- Easy to reason about during reviews

The state model is intentionally simple and predictable, reflecting real-world dashboard behavior without overengineering.

---

## 📊 Data Modeling Decisions

- All data is **typed** using TypeScript interfaces
- Mock data lives in `/data` to simulate backend responses
- UI is **fully data-driven**, not hardcoded JSX

Example:
```ts
AuditModule {
  id
  name
  score
  insights
  issues
  recommendations
}
This mirrors how a real API response would be consumed and allows the UI to scale naturally.

⚖️ Tradeoffs & Assumptions
To focus on frontend system design, the following tradeoffs were made:

❌ No authentication (assumed upstream)

❌ No backend APIs (mocked data instead)

❌ No charts library (textual clarity preferred)

❌ No persistence (state resets on refresh)

These were intentional decisions to keep the scope aligned with the assignment while demonstrating engineering judgment.

🌐 Deployment
The application is deployed on Vercel.

Live URL: 👉 (paste Vercel URL here)

GitHub Repository: 👉 (paste GitHub repo link here)

🔮 Future Improvements
API integration with real audit results

Authentication & role-based access

Data visualizations (trend charts, comparisons)

Exportable audit reports (PDF / JSON)

Dark mode & accessibility refinements

✅ Summary
This project focuses on:

Clean architecture

Strong system thinking

Clear AI product narrative

Production-quality frontend practices

Thank you for reviewing!

yaml
Copy code

---

# 🚀 2️⃣ DEPLOY TO VERCEL (STEP-BY-STEP)

### 🔹 Step 1: Push to GitHub

From project root:

```bash
git init
git add .
git commit -m "Kasparro frontend engineering assignment"
Create a GitHub repo named exactly:

Copy code
kasparro-frontend-ashutosh-kumar
Then push:

bash
Copy code
git branch -M main
git remote add origin https://github.com/<your-username>/kasparro-frontend-ashutosh-kumar.git
git push -u origin main