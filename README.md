<div align="center">
  <img src="https://timdesmet.be/img/favicon/web-app-manifest-192x192.png" alt="Tim De Smet" width="120"/>
  <h1>timdesmet.be</h1>
  <p><strong>Personal website for a technical product and innovation lead</strong></p>
</div>

---

## 🚀 Overview

This is the source code for **[timdesmet.be](https://timdesmet.be)** — a single-page website built with **Next.js**, **TypeScript**, and **GSAP animations**.  
It presents Tim De Smet as a **Technical Product & Innovation Lead** who combines product thinking, software engineering, infrastructure knowledge and delivery ownership to move complex initiatives from idea to production.

---

## 🧩 Tech Stack

- **Next.js** (Static Site Generation & App Router)
- **React 18**
- **TypeScript**
- **GSAP** for animation and scroll interactions
- **SCSS / CSS Modules** for styling
- **Deployed via [Wizzou](https://wizzou.com)**

---

## ⚙️ Development

### Install dependencies

```bash
npm install
# or
yarn install
```

### Run locally

```bash
npm run dev
# or
yarn dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ✉️ Contact Form Setup (Formspree + reCAPTCHA v3)

The contact form submits to **Formspree** (free tier), includes a hidden **honeypot** (`_gotcha`), and adds a **reCAPTCHA v3** token (`g-recaptcha-response`) on submit.

1. Create a free form on [Formspree](https://formspree.io/) and copy your form ID.
2. In Formspree form settings, add your notification email address (you will receive submission alerts by email).
3. In Formspree form settings, enable spam protection with your own reCAPTCHA secret key.
4. Create reCAPTCHA v3 keys in the [Google reCAPTCHA admin console](https://www.google.com/recaptcha/admin/create) for your domain.
5. Add these values to your local `.env.local`:

```bash
NEXT_PUBLIC_FORMSPREE_FORM_ID=your_form_id
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_recaptcha_v3_site_key
```

You can use `.env.example` as the template.

---

## 🧱 Project Structure

```
timdesmet.be/
├── app/               # Next.js App Router pages and layout
├── components/        # Reusable React components
├── contexts/          # Global React contexts
├── data/              # Data used througout the site
├── lib/schemas        # Form validation schemas
├── public/            # Static assets (images, fonts, etc.)
└── package.json
```

---

## 🪄 Animations

All scroll-based and entrance animations are powered by **GSAP** and **ScrollTrigger**.  
Animations are lightweight, performant, and trigger only once for visual polish without blocking rendering.

---

## 📦 Deployment

The site is deployed via **[Wizzou](https://wizzou.com)** for optimal performance and CDN edge caching.  
To build and serve manually:

```bash
npm run build
npm run start
```

---

## 👤 Author

**Tim De Smet**  
Technical Product & Innovation Lead  
📍 Antwerp, Belgium

---

## 🖼️ License

This project is open source and available under the [MIT License](LICENSE.md).
