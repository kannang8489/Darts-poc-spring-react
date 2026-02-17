# Run Project Guide

This guide helps you run the complete Spring Boot + React application.

## Prerequisites

1. **Java 21+** - Download from [oracle.com](https://www.oracle.com/java/technologies/downloads/)
2. **Gradle 8.5+** - Download from [gradle.org](https://gradle.org/) (or use included Gradle Wrapper)
3. **Node.js 16+** - Download from [nodejs.org](https://nodejs.org/)

Verify installations:
```bash
java -version
gradle --version
node -version
npm -version
```

## Step 1: Start Backend

Open a terminal and navigate to the backend:

```bash
cd backend
./gradlew clean build
./gradlew bootRun
```

Wait for the message: `Application started in ... seconds`

✅ Backend is running at: `http://localhost:8080`

Test with: `http://localhost:8080/api/hello`

## Step 2: Start Frontend

Open a **new terminal** and navigate to the frontend:

```bash
cd frontend
npm install
npm run dev
```

Wait for the message: `Local: http://localhost:3000`

✅ Frontend is running at: `http://localhost:3000`

## Step 3: Access Application

Open your browser and go to:
```
http://localhost:3000
```

You should see:
- Welcome/Home page
- Dashboard with statistics
- Messages management
- Modern UI with Tailwind CSS

## Using the Application

### Home Page
- Welcome message from backend
- Technology stack overview

### Dashboard
- View application statistics
- Real-time message count
- System health status

### Messages
- Create new messages (title + content)
- View all messages
- Edit existing messages
- Delete messages
- Search messages by title

## API Endpoints (Test with Postman/cURL)

### Health Check
```bash
curl http://localhost:8080/api/health
```

### Hello World
```bash
curl http://localhost:8080/api/hello
```

### Get All Messages
```bash
curl http://localhost:8080/api/messages
```

### Create Message
```bash
curl -X POST http://localhost:8080/api/messages \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Hello World"}'
```

### Dashboard Stats
```bash
curl http://localhost:8080/api/dashboard/stats
```

## Database

SQLite database file: `backend/dashboard.db`

Tables:
- `messages` - Store application messages
- `dashboard_stats` - Store dashboard statistics

Automatically created on first run.

## Stopping the Application

Press `Ctrl+C` in both terminal windows.

## Production Build

### Build Backend
```bash
cd backend
./gradlew clean build
java -jar build/libs/dashboard-app-1.0.0.jar
```

### Build Frontend
```bash
cd frontend
npm run build
# Output in dist/ folder
```

## Troubleshooting

### Port Already in Use

**Port 8080 (Backend):**
Edit `backend/src/main/resources/application.yml`
```yaml
server:
  port: 8081  # Change to available port
```

**Port 3000 (Frontend):**
Edit `frontend/vite.config.js`
```javascript
server: {
  port: 3001,
}
```

### Database Locked
Only one backend instance should run. Close other terminals.

### CORS Error
Check that both services are running and CORS is configured in backend.

### Dependencies Error
```bash
# Backend
cd backend
./gradlew clean build

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## Performance Tips

- Close unused applications to free memory
- Use Chrome DevTools to monitor performance
- Backend uses hot reload in development mode
- Frontend uses Vite with instant hot module reload

## Next Steps

1. Customize the application styling in Tailwind config
2. Add more pages to the React router
3. Extend API endpoints in backend controllers
4. Add database migrations or seed data
5. Implement authentication (JWT)
6. Add file upload functionality
7. Deploy to cloud platform (AWS, Heroku, etc.)

---

For detailed guides, see:
- `backend/README.md` - Backend documentation
- `frontend/README.md` - Frontend documentation
- `README.md` - Project overview
