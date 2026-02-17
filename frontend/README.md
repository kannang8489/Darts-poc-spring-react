# React Frontend Build and Run Guide

## Prerequisites
- Node.js 16+ 
- npm 8+

## Quick Start

### Install Dependencies
```bash
cd frontend
npm install
```

### Development Server
```bash
npm run dev
```

Frontend will be available at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

Output will be in `dist/` directory

### Preview Production Build
```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   └── common/          # Shared UI components
├── pages/               # Page components
├── services/            # API service layer
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Features

- **Component-Based**: Modular React components
- **Routing**: React Router for navigation
- **API Integration**: Axios for API calls
- **Styling**: Tailwind CSS for responsive design
- **Build Tool**: Vite for fast development

## API Configuration

Backend API endpoint is configured in `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

## Environment Variables

Create a `.env` file (optional):
```
VITE_API_URL=http://localhost:8080/api
```

## Development Workflow

1. Start development server: `npm run dev`
2. Make changes to components in `src/`
3. Hot reload will refresh automatically
4. Test in browser at `http://localhost:3000`
5. Build for production: `npm run build`

## Dependencies

- **react**: ^18.2.0
- **react-dom**: ^18.2.0
- **axios**: ^1.6.2
- **react-router-dom**: ^6.20.1
- **tailwindcss**: ^3.3.6
- **vite**: ^5.0.8

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Troubleshooting

### Port 3000 Already in Use
Edit `vite.config.js` and change the port:
```javascript
server: {
  port: 3001,
}
```

### API Connection Issues
Check:
1. Backend is running on `http://localhost:8080`
2. CORS is properly configured in backend
3. API endpoint in `src/services/api.js` is correct

### Dependencies Issues
Clear and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```
