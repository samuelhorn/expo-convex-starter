# Expo Convex Starter

A lean, well-organized starter template for building React Native apps with Expo Router and Convex.

## Project Structure

```
expo-convex-starter/
├── app/                    # Routes only (Expo Router)
│   ├── _layout.tsx        # Main layout (lean & focused)
│   └── index.tsx          # Home route
├── components/            # All reusable components
│   ├── auth/             # Authentication components
│   ├── CustomDrawerContent.tsx
│   ├── ThemedButton.tsx, ThemedText.tsx, etc.
│   └── index.ts          # Clean exports
├── providers/            # Context providers
│   ├── ConvexProvider.tsx
│   ├── AppProvider.tsx
│   └── index.ts          # Clean exports
├── convex/               # Convex backend
├── constants/            # App constants
└── assets/              # Static assets
```

## Key Features

- **Lean Layout**: Minimal, focused root layout
- **Proper Organization**: Follows Expo Router best practices
- **Clean Imports**: Index files for easy importing
- **Type Safety**: Full TypeScript support
- **Authentication**: Built-in Convex auth with multiple providers
- **Themed Components**: Consistent UI components

## Getting Started

1. Clone this repository
2. Install dependencies: `npm install`
3. Set up your Convex project
4. Add your `EXPO_PUBLIC_CONVEX_URL` to environment variables
5. Run: `npm start`

## Architecture Benefits

- **Separation of Concerns**: Routes, components, and providers are clearly separated
- **Scalability**: Easy to add new features without cluttering the layout
- **Maintainability**: Each piece has a single responsibility
- **Reusability**: Components can be easily shared and tested

See `app/README.md` for detailed documentation of the app structure.
