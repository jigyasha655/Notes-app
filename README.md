# Notes App - Evernote Style MVP

A responsive Notes Management Web Application similar to Evernote or Apple Notes. Users can create, categorize, view, edit, and delete notes with a clean, modern UI.

## Features

- ✅ **Notes UI**: Sidebar with categories (All Notes, Work, Personal, Ideas) and responsive grid/list layout
- ✅ **Create Notes**: Modal form for creating notes with title, description, category, and automatic timestamp
- ✅ **Edit Notes**: Click any note to open it for editing
- ✅ **Delete Notes**: Delete functionality with confirmation dialog
- ✅ **Category Filtering**: Filter notes by category from the sidebar
- ✅ **Data Persistence**: All changes are saved to localStorage
- ✅ **Initial Data**: Loads initial notes from `public/notes.json`
- ✅ **Duplicate Detection**: Automatically handles duplicate titles within categories by appending numbering (1), (2), etc., and shows "Duplicate Title" badge
- ✅ **Responsive Design**: Fully responsive layout that works on mobile and desktop devices

## Tech Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **date-fns** - Date formatting

## Project Structure

```
care/
├── public/
│   ├── notes.json          # Initial notes data
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx              # Category sidebar component
│   │   ├── NoteCard.tsx             # Individual note card component
│   │   ├── NoteModal.tsx            # Create/Edit note modal
│   │   └── DeleteConfirmation.tsx   # Delete confirmation dialog
│   ├── utils/
│   │   ├── storage.ts               # localStorage utilities
│   │   └── duplicates.ts            # Duplicate title handling
│   ├── types.ts                     # TypeScript type definitions
│   ├── App.tsx                      # Main application component
│   ├── main.tsx                     # Application entry point
│   └── style.css                    # Global styles with Tailwind
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd care
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in the terminal)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally

## Deployment

### GitHub Pages

1. Install `gh-pages` package:
```bash
npm install -D gh-pages
```

2. Add deploy script to `package.json`:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

3. Update `vite.config.ts` to set the base path:
```typescript
export default defineConfig({
  plugins: [react()],
  base: '/care/', // Replace 'care' with your repository name
})
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages in your repository settings (Settings → Pages → Source: gh-pages branch)

### Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

Or connect your GitHub repository to Netlify and set:
- Build command: `npm run build`
- Publish directory: `dist`

## How It Works

### Data Flow

1. **Initial Load**: The app first checks localStorage for saved notes. If none exist, it loads initial notes from `public/notes.json`.

2. **Persistence**: All note operations (create, update, delete) automatically save to localStorage.

3. **Filtering**: Notes are filtered by the selected category from the sidebar.

4. **Duplicate Handling**: When creating or editing a note, if a duplicate title exists in the same category, the app automatically appends a number (e.g., "Meeting Notes (1)") and shows a "Duplicate Title" badge.

### Key Components

- **App.tsx**: Main container managing state and coordinating all components
- **Sidebar**: Category navigation (hidden on mobile, shown as horizontal tabs)
- **NoteCard**: Displays individual notes with category badge, date, and delete button
- **NoteModal**: Form for creating and editing notes
- **DeleteConfirmation**: Confirmation dialog before deleting notes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

