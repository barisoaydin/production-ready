# Production Ready API

## Overview
This project is a production-ready backend starter built with Express, TypeScript, and Prisma.

It provides a secure and modular API architecture with JWT authentication, role-based authorization, validation layers, centralized error handling, and an admin panel for user management.

The goal is to offer a clean, scalable base for real-world REST API development.

## Key Features
- JWT-based authentication system (register / login)
- Role-based access control (`ADMIN` / `USER`)
- User and post domain modules with layered architecture
- Admin panel for user listing, filtering, create and delete actions
- Request validation with `zod`
- Pagination middleware and query normalization
- Centralized error handling and consistent API responses
- Prisma ORM with relational schema (`User`, `Post`, `AuditLog`)
- Environment variable validation

## Technical Details
The application is structured with modular route-controller-service layers and middleware-based request flow.

It demonstrates:
- Authentication and authorization with JWT
- Asynchronous API workflows (`async/await`)
- ORM-based relational data management via Prisma
- Input validation and safe request parsing
- Dynamic frontend interaction for auth/admin operations
- Maintainable and extensible folder structure

## Technologies Used
- TypeScript
- Node.js
- Express.js
- Prisma ORM
- SQLite (default local database)
- Zod
- JSON Web Token (`jsonwebtoken`)
- HTML5, CSS3, Vanilla JavaScript (frontend demo)

## Installation
1. Clone the repository
```bash
git clone https://github.com/barisoaydin/production-ready.git
```

2. Navigate to the project directory
```bash
cd production-ready
```

3. Install dependencies
```bash
npm install
```

4. Create environment file
```bash
copy .env.example .env
```

5. Generate Prisma client and run migrations
```bash
npx prisma generate
npx prisma migrate dev --name init
```

6. (Optional) Create default admin user
```bash
node scripts/create-admin.js
```

7. Run the project
```bash
npm run dev
```

## API Endpoints (Examples)
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/users/me`
- `GET /api/v1/users` (ADMIN)
- `POST /api/v1/users` (ADMIN)
- `DELETE /api/v1/users/:id` (ADMIN)
- `POST /api/v1/posts`
- `GET /api/v1/posts?page=1&limit=10`

## Frontend Demo
- User panel: `http://localhost:4000/`
- Admin panel: `http://localhost:4000/admin`
- Default admin credentials:
	- Email: `admin@example.com`
	- Password: `admin123`

## Future Improvements
- Refresh token and session management strategy
- Rate limiting and brute-force protection
- Email verification and password reset flows
- Automated tests (unit/integration/e2e)
- CI/CD pipeline and deployment templates

## License
MIT License
