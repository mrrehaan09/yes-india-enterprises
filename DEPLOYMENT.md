# YES INDIA ENTERPRISES Website Deployment Guide

This guide explains how to configure, run, build, and deploy your new single-page corporate-industrial website. It is designed to be beginner-friendly.

---

## 1. Local Setup and Installation

### Prerequisites
Make sure you have **Node.js** installed on your computer. You can download it from [nodejs.org](https://nodejs.org/).

### Steps:
1. Open your terminal or command prompt.
2. Navigate to the project folder:
   ```bash
   cd yes-india-portal
   ```
3. Install all necessary dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open the address shown in your terminal (usually `http://localhost:5173/`) in your web browser.

---

## 2. Setting Up the Contact Form Backend

The contact form is configured to work with static serverless form submission endpoints like **Formspree** or **Web3Forms** so that you do not need to build your own server backend.

### Setup Instructions:
1. Create a free account at one of these popular providers:
   - **Formspree**: [formspree.io](https://formspree.io/)
   - **Web3Forms**: [web3forms.com](https://web3forms.com/)
2. Create a new form in their dashboard to obtain a unique submission URL (e.g., `https://formspree.io/f/xbjnzlpv`).
3. In the root directory of this project, create a new file named `.env`:
   - Duplicate the existing `.env.example` file and rename the copy to `.env`.
4. Open your `.env` file and replace the placeholder URL with your actual form URL:
   ```env
   VITE_FORM_ENDPOINT=https://formspree.io/f/your_form_id
   ```
5. Save the file and restart your local dev server. Form submissions will now deliver straight to your email.

---

## 3. How to Update Business Information and Media

### Editing Text Content
To update your phone number, email address, WhatsApp text, or navigation links, edit the centralized configuration file:
- File path: [`src/config/business.ts`](file:///C:/Users/mahbo/.gemini/antigravity/scratch/yes-india-portal/src/config/business.ts)
Any changes made here will automatically update across the entire website.

### Replacing Images and Silhouettes
- Place your new generator photos, silhouettes, or background assets inside the public assets folder: `C:\Users\mahbo\.gemini\antigravity\scratch\yes-india-portal\public\assets` or `src/assets`.
- Update the import paths or variables in the styling sheets (`src/index.css`) or sections where backgrounds are defined.

---

## 4. Production Build and Testing

Before deploying, verify that the application builds and compile checks pass successfully:

1. Compile the production package:
   ```bash
   npm run build
   ```
2. Preview the built package locally to check the final bundle behavior:
   ```bash
   npm run preview
   ```
3. Run the linter check to scan for syntax issues:
   ```bash
   npm run lint
   ```

---

## 5. Deployment Options (Free and Beginner-Friendly)

You can host this static React website for free on several popular platforms:

### Option A: Netlify (Recommended)
1. Register a free account at [netlify.com](https://www.netlify.com/).
2. Run `npm run build` locally.
3. Drag and drop the generated `dist` folder into the Netlify dropzone.
4. Add your Environment Variables:
   - Go to Site Settings > Environment variables in Netlify.
   - Add `VITE_FORM_ENDPOINT` with your serverless form endpoint URL as the value.
5. Trigger a rebuild. Your site is live!

### Option B: Vercel
1. Register a free account at [vercel.com](https://vercel.com/).
2. Install Vercel CLI or connect your GitHub repository.
3. Import the project. Under environment variables, add `VITE_FORM_ENDPOINT`.
4. Click Deploy.

---

## 6. Custom Domain Mapping

Once your site is hosted on Netlify or Vercel:
1. Go to your hosting dashboard's "Domain Settings" section.
2. Click "Add Custom Domain" and input your domain (e.g., `yesindiaenterprises.com`).
3. Update your DNS settings at your domain registrar (GoDaddy, Namecheap, etc.) to point the CNAME or ALIAS records to your Netlify/Vercel host domain as specified in their setup guide.
