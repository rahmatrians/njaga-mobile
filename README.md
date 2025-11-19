# Njaga - Password Manager

A secure password manager app built with React Native Expo, implementing Atomic Design and Clean Architecture principles.

## Architecture

### Atomic Design Structure
```
src/
├── components/
│   ├── atoms/          # Basic building blocks (Button, Typography, StarIcon)
│   ├── molecules/      # Simple combinations (Logo, HeroText)
│   ├── organisms/      # Complex components (BackgroundDecoration)
│   └── templates/      # Page layouts (AuthTemplate)
├── screens/            # Complete pages
├── services/           # Business logic and API calls
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
├── constants/          # App constants (colors, etc.)
└── utils/              # Utility functions
```

### Clean Architecture Layers
- **Presentation Layer**: Components, Screens, Hooks
- **Domain Layer**: Types, Business Logic
- **Data Layer**: Services, API calls

## Features
- Secure password storage
- PIN and account data management
- Google Sign-In authentication
- Dark theme UI
- Responsive design

## Getting Started

```bash
npm install
npm start
```

## Development
- Use atomic design principles when creating new components
- Follow TypeScript best practices
- Implement proper error handling
- Write unit tests for business logic# njaga-mobile
