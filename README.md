## ReduxListAppLAB5 – Redux State Management Demo (Expo) Project

## Project Metadata
- Author: Harry Joseph (hjoseph77)
- Created: 2025-10-18
- Platform: Expo (React Native + TypeScript + Expo Router)
- Package Manager: npm
- Minimum React Native version: 0.81.x
- Routing: File‑based via `expo-router`
- State Management: Redux Toolkit

## Overview
ReduxListAppLAB5 demonstrates Redux state management in React Native. The project showcases how to create a simple todo list application where users can add items to a list, with all state management handled by Redux store rather than local component state.

## 📥 Quick Download

**Get the complete project instantly:**

[![Download ReduxListAppLAB5](https://img.shields.io/badge/Download-ReduxListAppLAB5.zip-blue?style=for-the-badge&logo=download)](https://github.com/hjoseph77/ReduxListAppLAB5/releases/download/v1/ReduxListAppLAB5.zip)

*Complete Expo project with Redux demo ready to run*

## Important: Where your Redux code lives
- The main Redux store setup is in [`redux/store.js`](redux/store.js) with Redux Toolkit configuration
- Redux actions are defined in [`redux/actions.js`](redux/actions.js) for adding items to the list
- Redux reducers are in [`redux/reducers.js`](redux/reducers.js) handling state changes
- The main UI component is in [`app/(tabs)/index.tsx`](app/(tabs)/index.tsx) with Redux integration

## Project Explorer
An interactive, collapsible view of the codebase. Click file names to open them.

<details open>
   <summary><strong>redux/ – State Management</strong></summary>

   - 📁 <strong>redux</strong>
      - 📄 [`store.js`](redux/store.js) – **Redux store configuration**
      - 📄 [`actions.js`](redux/actions.js) – **Action creators for list management**
      - 📄 [`reducers.js`](redux/reducers.js) – **State reducers and logic**
</details>

<details open>
   <summary><strong>app/ – Routes & Navigation</strong></summary>

   - 📁 <strong>app</strong>
      - 📄 [`_layout.tsx`](app/_layout.tsx) – Root layout with Redux Provider
      - 📄 [`modal.tsx`](app/modal.tsx) – Example modal screen
      - 📁 <strong>(tabs)</strong>
         - 📄 [`_layout.tsx`](app/(tabs)/_layout.tsx) – Bottom tab navigator config
         - 🏠 [`index.tsx`](app/(tabs)/index.tsx) – **Main Redux list demo screen**
         - 🔍 [`explore.tsx`](app/(tabs)/explore.tsx) – Explore screen placeholder
</details>

<details>
   <summary><strong>components/ – Reusable UI</strong></summary>

   - 📁 <strong>components</strong>
      - 🖼️ [`parallax-scroll-view.tsx`](components/parallax-scroll-view.tsx) – Parallax header wrapper
      - ✨ [`themed-text.tsx`](components/themed-text.tsx) – Theme aware text
      - 🎨 [`themed-view.tsx`](components/themed-view.tsx) – Theme aware container
      - 🔔 [`haptic-tab.tsx`](components/haptic-tab.tsx) – Haptic feedback for tabs
      - 🔗 [`external-link.tsx`](components/external-link.tsx) – External URL opener
      - 👋 [`hello-wave.tsx`](components/hello-wave.tsx) – Animated wave component
      - 📁 ui
         - 📂 [`collapsible.tsx`](components/ui/collapsible.tsx) – Expand/collapse content region
         - 🧩 [`icon-symbol.tsx`](components/ui/icon-symbol.tsx) – Generic platform icon
         - 🧩 [`icon-symbol.ios.tsx`](components/ui/icon-symbol.ios.tsx) – iOS variant icon
</details>

<details>
   <summary><strong>constants/ & hooks/ – Theming & Utilities</strong></summary>

   - 🎛️ [`constants/theme.ts`](constants/theme.ts) – Theme tokens & palette
   - 🧵 Hooks:
      - [`hooks/use-color-scheme.ts`](hooks/use-color-scheme.ts) – Native color scheme
      - [`hooks/use-color-scheme.web.ts`](hooks/use-color-scheme.web.ts) – Web override
      - [`hooks/use-theme-color.ts`](hooks/use-theme-color.ts) – Resolve themed colors
</details>

<details>
   <summary><strong>Assets & Scripts</strong></summary>

   - 🖼️ `assets/images/` – Icons, splash, logos
   - 🛠️ [`scripts/reset-project.js`](scripts/reset-project.js) – Reset scaffold helper
</details>

<details>
   <summary><strong>Config & Meta</strong></summary>

   - ⚙️ [`app.json`](app.json) – Expo configuration (name, icons, splash)
   - 📦 [`package.json`](package.json) – Dependencies & scripts (includes Redux Toolkit)
   - 🧪 [`tsconfig.json`](tsconfig.json) – TypeScript compiler options
   - 🔍 [`eslint.config.js`](eslint.config.js) – Lint rules
   - 📝 [`README.md`](README.md) – Documentation (this file)
</details>

## File structure

```text
ReduxListAppLAB5/
├── 📁 redux/                        # Redux state management
│   ├── 🏪 store.js                  # Redux store configuration
│   ├── ⚡ actions.js                # Action creators and types
│   └── 🔄 reducers.js               # State reducers and logic
│
├── 📁 app/                          # Route definitions (file-based routing)
│   ├── 🧭 _layout.tsx               # Root layout (Redux Provider + theme)
│   ├── 🪟 modal.tsx                 # Modal screen example
│   └── 🗂️ (tabs)/                   # Group (not in URL) for tab routes
│       ├── 🧭 _layout.tsx           # Bottom tab navigator config
│       ├── 🏠 index.tsx             # Home screen with Redux list demo
│       └── 🔍 explore.tsx           # Explore screen placeholder
│
├── 📁 components/                   # Reusable UI components
│   ├── 👋 hello-wave.tsx            # Animated wave / greeting
│   ├── 🖼️ parallax-scroll-view.tsx  # Parallax scroll wrapper
│   ├── ✨ themed-text.tsx           # Theme aware <Text>
│   ├── 🎨 themed-view.tsx           # Theme aware <View>
│   ├── 🔔 haptic-tab.tsx            # Haptic feedback tab item
│   ├── 🔗 external-link.tsx         # External link component
│   └── 📁 ui/                       # Lower-level UI helpers
│       ├── 📂 collapsible.tsx       # Expand / collapse container
│       ├── 🧩 icon-symbol.tsx       # Generic icon symbol
│       └── 🧩 icon-symbol.ios.tsx   # iOS specific icon variant
│
├── 📁 constants/
│   └── 🎛️ theme.ts                 # Color palette & tokens
│
├── 📁 hooks/                        # Hooks for theme & color scheme
│   ├── 🌗 use-color-scheme.ts       # Native color scheme detection
│   ├── 🌐 use-color-scheme.web.ts   # Web override implementation
│   └── 🎛️ use-theme-color.ts        # Themed color resolver
│
├── 📁 assets/
│   └── 🖼️ images/                   # Icons, splash, logos
│
├── 📁 docs/
│   └── 🖼️ screenshots/              # Project screenshots for README
│
├── 📁 scripts/
│   └── 🛠️ reset-project.js          # Reset scaffold utility
│
├── ⚙️ app.json                      # Expo configuration (name, icons)
├── 📦 package.json                  # Dependencies & scripts (Redux included)
├── 🧾 tsconfig.json                 # TypeScript compiler options
├── 🔍 eslint.config.js              # Lint rules
└── 📝 README.md                     # Documentation (this file)
```

### Quick Code Reference
| Icon | Type | Path | Purpose |
|------|------|------|---------|
| 🏪 | Store | [`redux/store.js`](redux/store.js) | **Redux store setup with Redux Toolkit** |
| ⚡ | Actions | [`redux/actions.js`](redux/actions.js) | **Action creators for adding items** |
| 🔄 | Reducer | [`redux/reducers.js`](redux/reducers.js) | **State management and updates** |
| 🧭 | Layout | [`app/_layout.tsx`](app/_layout.tsx) | Root navigation (Redux Provider + theme) |
| 🪟 | Modal | [`app/modal.tsx`](app/modal.tsx) | Example modal screen |
| 🧭 | Layout | [`app/(tabs)/_layout.tsx`](app/(tabs)/_layout.tsx) | Bottom tab navigator setup |
| 🏠 | Screen | [`app/(tabs)/index.tsx`](app/(tabs)/index.tsx) | **Main Redux list demo screen** |
| 🔍 | Screen | [`app/(tabs)/explore.tsx`](app/(tabs)/explore.tsx) | Explore placeholder |
| 🎛️ | Theme | [`constants/theme.ts`](constants/theme.ts) | Theme palette & tokens |
| 🎛️ | Hook | [`hooks/use-theme-color.ts`](hooks/use-theme-color.ts) | Themed color resolver |
| 🌗 | Hook | [`hooks/use-color-scheme.ts`](hooks/use-color-scheme.ts) | Native color scheme |
| 🌐 | Hook | [`hooks/use-color-scheme.web.ts`](hooks/use-color-scheme.web.ts) | Web color scheme override |

## Get started

1. **Download the project:**
   ```bash
   # Option 1: Download from GitHub releases
   curl -L -o ReduxListAppLAB5.zip https://github.com/hjoseph77/ReduxListAppLAB5/releases/download/v1/ReduxListAppLAB5.zip
   unzip ReduxListAppLAB5.zip
   cd ReduxListAppLAB5
   
   # Option 2: Clone from repository
   git clone https://github.com/hjoseph77/ReduxListAppLAB5.git
   cd ReduxListAppLAB5
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the app:**
   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a:
- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Screenshots

**Live Demo - Redux List in Action:**

<div align="center">
  <img src="docs/screenshots/redux-demo-complete.png" alt="Redux List Demo - Complete App Interface" width="400"/>
</div>

*Screenshot shows the complete Redux list functionality: header with title, input field with "Add" button, and FlatList displaying 5 items managed by Redux store*

## Redux Architecture

### Store Structure
```javascript
// Store state shape
{
  list: {
    items: string[]  // Array of list items
  }
}
```

### Available Actions
- `ADD_ITEM` - Adds a new item to the list

### Key Features
- ✅ **Redux state management** - All list data stored in Redux store
- ✅ **No local state** - Only input field uses local state
- ✅ **Immutable updates** - Proper Redux patterns with spread operators
- ✅ **TypeScript support** - Type-safe Redux integration
- ✅ **Real-time updates** - Immediate UI updates when items are added
- ✅ **Empty state handling** - User-friendly empty list message
- ✅ **Input validation** - Prevents adding empty items

## Learn more

To learn more about developing your project with Expo and Redux, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Redux Toolkit documentation](https://redux-toolkit.js.org/): Modern Redux development patterns
- [React Redux hooks](https://react-redux.js.org/api/hooks): `useSelector` and `useDispatch` usage
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

---

*This project demonstrates modern Redux state management techniques with Redux Toolkit in React Native, showcasing proper separation of concerns and immutable state updates.*
