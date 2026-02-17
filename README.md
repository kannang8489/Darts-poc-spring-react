# Enterprise Spring Boot + React Dashboard Application

A modern, enterprise-level full-stack web application built with Spring Boot 3.2.1 and React 18.2, featuring a beautiful dashboard with SQLite database and RESTful API.

## Features

- ✅ **Modern UI**: Built with React and Tailwind CSS
- ✅ **Enterprise Architecture**: Well-structured backend with Spring Boot
- ✅ **RESTful API**: Complete REST API with CRUD operations
- ✅ **Database**: SQLite for lightweight, file-based persistence
- ✅ **Dashboard**: Interactive dashboard with real-time statistics
- ✅ **Message Management**: Full message CRUD functionality
- ✅ **Search**: Search messages by title
- ✅ **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
spring-react-dashboard/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/dashboard/
│   │   │   │   ├── config/          # Configuration
│   │   │   │   ├── controller/      # REST Controllers
│   │   │   │   ├── entity/          # JPA Entities
│   │   │   │   ├── repository/      # Data repositories
│   │   │   │   ├── service/         # Business logic
│   │   │   │   ├── dto/             # Data Transfer Objects
│   │   │   │   └── DashboardApplication.java
│   │   │   └── resources/
│   │   │       └── application.yml  # Configuration
│   │   └── test/
│   ├── build.gradle
│   ├── settings.gradle
│   └── gradle.properties
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── common/              # Shared components
    │   ├── pages/                   # Page components
    │   ├── services/                # API services
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── index.html
```

## Prerequisites

- Java 21+
- Gradle 8.5+ (or use included Gradle Wrapper)
- Node.js 16+ and npm 8+

## Setup & Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Build the project:
```bash
./gradlew clean build
```

3. Run the Spring Boot application:
```bash
./gradlew bootRun
```

The backend will start at `http://localhost:8080`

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
npm run dev
```

The frontend will start at `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /api/health` - Check application health
- `GET /api/hello` - Hello World endpoint

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/all-stats` - Get all dashboard statistics

### Messages
- `GET /api/messages` - Get all messages
- `GET /api/messages/{id}` - Get message by ID
- `POST /api/messages` - Create new message
- `PUT /api/messages/{id}` - Update message
- `DELETE /api/messages/{id}` - Delete message
- `GET /api/messages/search?keyword=xxx` - Search messages

## Database

The application uses SQLite for data persistence. The database file is automatically created at:
```
backend/dashboard.db
```

### Database Entities
- **Message**: Stores message data with title and content
- **DashboardStats**: Stores dashboard statistics

## Build for Production

### Backend
```bash
cd backend
mvn clean package
java -jar target/dashboard-app-1.0.0.jar
```

### Frontend
```bash
cd frontend
npm run build
# Dist folder will contain the production build
```

## Technologies Used

- **Backend**:
  - Spring Boot 3.2.1
  - Spring Data JPA
  - Lombok
  - SQLite with Hibernate
  - Maven

- **Frontend**:
  - React 18.2
  - React Router 6
  - Axios
  - Tailwind CSS
  - Vite

## Features Implemented

### Dashboard Page
- Real-time statistics cards
- Message count
- System health status
- Uptime information

### Messages Page
- View all messages
- Create new messages
- Edit existing messages
- Delete messages
- Search messages by title

### Home Page
- Welcome screen
- Application features overview
- Technology stack information

## Configuration

### CORS Configuration
The application is configured to accept requests from:
- `http://localhost:3000`
- `http://localhost:5173`

Update `CorsConfig.java` if you need to modify these settings.

### Database Configuration
Configure database settings in `application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:sqlite:dashboard.db
```

## Running Tests

### Backend
```bash
mvn test
```

## Environment Variables

Create a `.env` file in the frontend directory (optional):
```
VITE_API_URL=http://localhost:8080/api
```

## Troubleshooting

### Port Already in Use
If port 8080 (backend) or 3000 (frontend) is already in use:

**Backend**: Change `server.port` in `application.yml`
**Frontend**: Change port in `vite.config.js`

### Database Locked Error
If you get a "database is locked" error, ensure only one instance of the backend is running.

### CORS Error
If you see CORS errors, check that both frontend and backend are running and the CORS configuration is correct.

## License

This project is provided as-is for development and learning purposes.

## Support

For issues or questions, please check the logs and ensure:
1. Backend is running on port 8080
2. Frontend is running on port 3000
3. Database file is readable and writable
4. Dependencies are properly installed

---

**Created**: February 2026
**Version**: 1.0.0
**Status**: Production Ready
