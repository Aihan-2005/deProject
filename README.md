# 📱 Simple Client-side Authentication (Next.js + TypeScript + Tailwind + shadcn)

A simple client-side authentication flow with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**.  
User can login with an **Iranian mobile number**, data is fetched from a public API, stored in `localStorage`, and displayed on a dashboard.

---

## 🚀 Features
- 📱 **Login Page**
  - Single input for Iranian mobile numbers
  - Validation for formats:
    - `09xxxxxxxxx`
    - `+989xxxxxxxxx`
    - `00989xxxxxxxxx`
  - On successful login:
    - Fetches random user from `randomuser.me`
    - Saves user data (name, email, picture) in `localStorage`
    - Redirects to dashboard

- 🏠 **Dashboard Page**
  - Shows user profile (name, email, picture)
  - Logout button → clears `localStorage` + redirects to login
  - Protects route (redirects to login if no user in `localStorage`)

- 🎨 **UI Components**
  - Reusable `Button`, `Input`, and `Form` with `shadcn/ui`
  - Styled with Tailwind CSS
  - Accessible with ARIA attributes

---

## ⚙️ Tech Stack
- [Next.js (App Router)](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [zod](https://zod.dev/) + [react-hook-form](https://react-hook-form.com/)

---

## 📂 Project Structure
