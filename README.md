# ChallanClear

**ChallanClear** is a streamlined, citizen-centric digital resolution layer designed to modernize how citizens verify and dispute traffic violations (eChallans). Built on the Next.js App Router and powered by high-speed LLM inference, it acts as a smart bridge between the public and traffic authorities.

---

## 📖 The Problem & Solution

The current eChallan system often leaves citizens feeling helpless when they receive an incorrect ticket. Existing portals are dense, confusing, and lack an accessible mechanism for raising disputes. If a citizen needs to challenge a mismatched vehicle or location, they are forced to manually draft formal complaints and navigate a disjointed, opaque process.

**ChallanClear** eliminates this friction. Instead of a primitive data table, it provides a guided, multi-step resolution wizard. When a user spots an error, they simply state the issue in plain language. Our AI integration instantly structures their input into a formal, legally sound grievance draft ready for submission. Furthermore, it provides a transparent timeline tracking the status of their dispute in real-time.

By prioritizing empathetic design and leveraging AI to handle the legal heavy-lifting, ChallanClear transforms a stressful, bureaucratic nightmare into a seamless, accessible experience.

## ✨ Key Features

- **Guided Resolution Wizard**: A step-by-step flow (Verify → Grievance → Timeline) that breaks down complex bureaucratic processes into simple, digestible steps.
- **AI-Assisted Drafting**: Uses Groq LLMs to translate simple citizen inputs ("I wasn't there") into structured, formal grievance letters.
- **Mock RTO Database**: Powered by Prisma and SQLite to securely simulate real-time violation records.
- **Real-Time Status Tracking**: A transparent timeline dashboard where citizens can track the status of their active disputes.
- **Modern, Accessible UI**: Built with Tailwind CSS and Framer Motion for a premium, fast, and responsive user experience.

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, React Server Components)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Database ORM**: [Prisma](https://www.prisma.io/)
- **Database**: SQLite (Development/Mock DB)
- **AI Integration**: [Groq API](https://groq.com/) for high-speed LLM inference
- **Deployment**: [Netlify](https://www.netlify.com/)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- A Groq API Key

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/EmperorsReign05/ChallanClear.git
   cd ChallanClear
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory and add your API keys:
   ```env
   GROQ_API_KEY="your_groq_api_key_here"
   DATABASE_URL="file:./dev.db"
   ```

4. **Initialize the Database:**
   Run Prisma to generate the client and seed the mock data:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```
   *(Note: This creates the default `CC-28491` mock case used for the primary demo flow).*

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **View the application:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

- `app/` - Next.js App Router pages and layouts.
  - `page.tsx` - The main landing page / citizen search portal.
  - `cases/[caseNumber]/` - The core dynamic routing for viewing and resolving a specific challan.
  - `dashboard/` - The citizen case inbox and tracking timeline.
- `components/` - Reusable UI components (buttons, panels, timeline steps).
- `lib/` - Core logic, type definitions, DB fetchers, and AI utilities.
- `prisma/` - Prisma schema definitions and database seeding scripts.
- `public/` - Static assets and generated logos.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
