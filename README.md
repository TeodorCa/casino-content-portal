# Casino Content Portal

A full-stack application that displays casino content (games, promotions, news) with client-side filtering and search functionality.

## Project Overview

This application consists of an Express.js backend serving casino content data and a React frontend with TypeScript that displays this content with interactive features including search, filtering, and expandable content sections.

## Technology Stack

- **Backend**: Express.js, TypeScript, CORS
- **Frontend**: React, TypeScript, CSS
- **Testing**: Jest, React Testing Library
- **Data**: Static JSON data (no database required)

## Setup Instructions

### Prerequisites

- Node.js (version 14 or higher)
- npm

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The backend server will run on `http://localhost:5001` and serve the API at `/api/content`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend application will run on `http://localhost:3000`.

## Running Tests

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test -- --watchAll=false
```

## Key Features

- **Navigation**: Switch between Casino Games, Promotions, and News sections
- **Game Search & Filtering**: Search games by title and filter by categories
- **Responsive Design**: Mobile-first approach with tablet and desktop layouts
- **Interactive Content**: Expandable promotions and news articles
- **Loading States**: Proper loading and error handling

## Key Decisions

1. **Port Configuration**: Used port 5001 instead of 5000 due to macOS AirTunes service conflict
2. **Styling Approach**: Individual CSS files per component for better organization
3. **State Management**: React hooks for local state management (no external libraries needed)
   - **Performance Optimization**: Used `useMemo` in GamesSection for filtering games and extracting categories to avoid recalculating on every component update
4. **TypeScript Usage**: Proper type definitions in separate files for better maintainability
5. **Additional Data Fields Used**: While the requirements specified only basic fields for each content type, I noticed the casinoContent.ts file contained additional data that could be used:

   **Casino Games** (requirements: title, provider, imageUrl):
   - Added `isNew` and `isPopular` flags as visual badges

   **Promotions** (requirements: title, snippet):
   - Added `imageUrl` for more attractive promotion cards
   - Added `expiryDate` display in expanded view for user awareness

   **News** (requirements: title, date):
   - Added `tags` display in expanded article content for better categorization
s
   These enhancements demonstrate proactive use of available data to improve user experience while maintaining all mandatory requirements.

## Challenges & Solutions

### Port Conflict Issue
**Challenge**: Initial backend setup on port 5000 was blocked by macOS AirTunes service (HTTP 403 Forbidden).
**Solution**: Changed backend port to 5001 and updated frontend API configuration accordingly.

### TypeScript Compatibility
**Challenge**: TypeScript error with Set spread operator: `Type 'Set<string>' can only be iterated through when using the '--downlevelIteration' flag`.
**Solution**: Used `Array.from(new Set())` instead of `[...new Set()]` for better TypeScript compatibility.

### Jest Configuration
**Challenge**: Backend tests required ts-jest preset for TypeScript compilation.
**Solution**: Installed and configured ts-jest to handle TypeScript files in Jest.

### Default Test Updates
**Challenge**: Create React App default tests were failing after replacing the template content.
**Solution**: Updated default tests to match the actual application content and functionality.

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── server.ts
│   │   ├── casinoContent.ts
│   │   └── tests/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── types/
│   │   └── App.tsx
│   └── package.json
└── README.md
```

## Next Steps

If more time was available, the following improvements would be implemented:

1. **Enhanced Testing**: More comprehensive test coverage including integration tests
2. **Error Boundaries**: React error boundaries for better error handling
3. **Performance Optimization**: Implement virtualization for large game lists
4. **Accessibility**: ARIA labels and keyboard navigation improvements
5. **State Management**: Consider Redux for more complex state scenarios
6. **Build Optimization**: Production build configuration and deployment setup