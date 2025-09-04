# Billing App Frontend

A modern, responsive React frontend for the Billing Application backend.

## Features

- **Authentication**: Login/Register with session-based auth
- **Dashboard**: Overview of bills, items, and statistics
- **Bill Management**: Create, view, delete bills with PDF download
- **Item Management**: CRUD operations for inventory items (Admin only)
- **Role-based Access**: Different features for Admin vs User roles
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running on http://localhost:8080

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Auth/           # Login/Register components
│   ├── Layout/         # Navigation and layout components
│   └── ProtectedRoute.js
├── context/            # React Context providers
│   └── AuthContext.js  # Authentication state management
├── pages/              # Main page components
│   ├── Dashboard.js    # Dashboard overview
│   ├── Bills.js        # Bill management
│   └── Items.js        # Item management (Admin only)
├── services/           # API service layer
│   └── api.js          # Axios configuration and API calls
├── App.js              # Main app component
├── App.css             # Global styles
└── index.js            # App entry point
```

## API Integration

The frontend integrates with the Spring Boot backend through:

- **Authentication**: `/api/v1/auth/*` endpoints
- **Bills**: `/api/bills/*` endpoints  
- **Items**: `/api/v1/items/*` endpoints

## User Roles

- **USER**: Can create, view, and manage their own bills
- **ADMIN**: Full access to all bills and item management

## Technologies Used

- React 18
- React Router v6
- Axios for API calls
- Lucide React for icons
- React Hot Toast for notifications
- CSS3 with modern features (Grid, Flexbox, Backdrop Filter)

## Development Notes

- The app uses session-based authentication with cookies
- All API calls include `withCredentials: true` for session handling
- Responsive design with mobile-first approach
- Modern UI with glassmorphism effects and smooth animations
