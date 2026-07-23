# Attendance System

This scaffold provides a GraphQL-based attendance system built with NestJS, TypeORM, and PostgreSQL.

## Features
- Worker, manager, location, job, and attendance request entities
- GraphQL API with strict validation via class-validator
- Manager approval restricted to locations they manage
- Third-party read-only access for worker attendance status
- TypeORM relations designed to avoid N+1 issues through explicit relation loading

## Run locally
1. Start PostgreSQL and create a database named attendance_db
2. Set environment variables if needed:
   - DB_HOST
   - DB_PORT
   - DB_USERNAME
   - DB_PASSWORD
   - DB_NAME
3. Install dependencies: npm install
4. Start the app: npm run start:dev

## Example GraphQL operations
```graphql
mutation CreateWorker {
  createWorker(input: { worker_name: "Alice" }) {
    worker_id
    worker_name
  }
}
```
