# Portfolio Website

A modern, responsive portfolio website built with Next.js, React, Tailwind CSS, and Framer Motion animations.

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** package manager

You can check if Node.js is installed by running:
```bash
node --version
npm --version
```

## Installation

1. Navigate to the project directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

## Running the Program

### Development Mode

To run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000` in your browser. The development server supports hot-reload, so changes to your code will automatically refresh the browser.

### Production Build

To create an optimized production build:

```bash
npm run build
```

### Production Mode

To run the production build locally:

```bash
npm run build
npm start
```

The application will be available at `http://localhost:3000`.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server with hot-reload |
| `npm run build` | Build the project for production |
| `npm start` | Start the production server (requires `build` first) |
| `npm run lint` | Run ESLint to check code quality |

## Project Structure

```
portfolio/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Home page
├── components/            # Reusable React components
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── FadeIn.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   └── Skills.tsx
├── data/                  # Static data
│   └── portfolio.ts
├── public/                # Static assets
│   └── images/
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Project dependencies
```

## Technologies Used

- **Next.js** - React framework for production
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **PostCSS** - CSS processing

## Features

- Responsive design that works on all devices
- Smooth animations and transitions with Framer Motion
- Sections for hero, about, skills, experience, projects, and contact
- Built with modern web standards and best practices

## Troubleshooting

### Port 3000 already in use
If port 3000 is already in use, you can specify a different port:
```bash
npm run dev -- -p 3001
```

### Module not found errors
Make sure all dependencies are installed:
```bash
npm install
```

### TypeScript errors
Clear the TypeScript cache:
```bash
rm -rf .next
npm run build
```

## License

This project is private and proprietary.
