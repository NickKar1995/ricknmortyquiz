# Rick and Morty Quiz

A dynamic quiz application built with modern React that tests your knowledge of Rick and Morty characters. Each quiz session generates 5 random questions with character images and multiple-choice answers.

## Features

- **Dynamic Question Generation**: 5 random questions per quiz with unique character sets
- **Visual Feedback**: Color-coded answers (green for correct, red for incorrect)
- **Score Tracking**: Real-time score display throughout the quiz
- **Dark/Light Mode**: Theme toggle with persistent preference
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Type-Safe**: Built with TypeScript for better DX and reliability

## Tech Stack

- **[React 19.2.0](https://react.dev/)** - Latest React with modern hooks and patterns
- **[React Compiler](https://react.dev/learn/react-compiler)** - Automatically optimizes your React application by handling memoization for you, eliminating the need for manual useMemo, useCallback, and React.memo.
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety and better developer experience
- **[Vite](https://vite.dev/)** - Fast build tool and dev server
- **[TanStack Query v5](https://tanstack.com/query/latest)** - Powerful data fetching and caching
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - High-quality, accessible UI components
- **[pnpm](https://pnpm.io/)** - Fast, disk space efficient package manager
- **[ESLint](https://eslint.org/)** - Linting with type-aware rules, unicorn plugin, and React best practices
- **[Prettier](https://prettier.io/)** - Code formatting
- **[react-error-boundary](https://github.com/bvaughn/react-error-boundary)** - Error handling for React components

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Lint code
pnpm lint
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── api/              # TanStack Query client configuration
├── components/       # Reusable UI components (shadcn/ui)
├── features/         # Feature-based modules
│   └── quiz/
│       ├── api/      # API fetch functions
│       ├── components/ # Quiz UI components
│       ├── hooks/    # Custom hooks (useQuiz, useCharacters)
│       ├── types/    # TypeScript types
│       └── utils/    # Helper functions
├── config/           # Environment configuration
└── lib/              # Shared utilities
```

## API

This project uses the [Rick and Morty API](https://rickandmortyapi.com/) to fetch character data.
