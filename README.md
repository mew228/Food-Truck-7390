# Food Truck Web Experience

A high-performance luxury 3D food truck ordering experience built with Next.js, Framer Motion, and Tailwind CSS.

## 🚀 Deployment on Vercel

Since the code is directly at the root, your Vercel deployment will automatically detect the correct folders (`.next`, `app`, `components`, etc.). 

**Crucial Deployment Step:**
When importing this repository into Vercel, ensure the **Root Directory** is set to `./` (the default). Do NOT set it to `onedrive` or `foodtruck`. Vercel will automatically build the site using Next.js.

## 📦 Project Structure

In this repository, you'll find everything nicely organized at the root:

- `./app` - Next.js App Router (Pages & Layout)
- `./components` - React components (Promos, Drawers, 3D Product Carousels)
- `./public` - Assets, Videos, and Images
- `./data` - Product and Menu configuration

## 🛠 Features

- **Mobile First Optimization**: Fluid 60fps scrolling animations directly on mobile canvas.
- **Glassmorphism**: Apple-style floating action buttons and blurring effects.
- **Neon Mode**: Secret interactive UI swap activated via sequence.

## 💻 Local Development

```bash
npm install
npm run dev
```

Open [https://foodtruck-iota.vercel.app](https://foodtruck-iota.vercel.app) to view it in the browser.
