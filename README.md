# Express-TS-Prisma-Postgres Starter Template

This is a starter template for building a backend application using Express.js, TypeScript, Prisma, and PostgreSQL. The project is pre-configured with Docker for easy setup and deployment.

## Features

- **Express.js**: Fast, unopinionated, minimalist web framework for Node.js.
- **TypeScript**: Strongly typed programming language that builds on JavaScript.
- **Prisma**: Next-generation ORM for Node.js and TypeScript.
- **PostgreSQL**: Open-source relational database.
- **Docker**: Containerized development and deployment.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

## Getting Started

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd server
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up the environment variables:
   Create a `.env` file in the root directory and add the following:

   ```env
   DATABASE_URL=postgresql://postgres:password@localhost:5432/mydb
   ACCESS_TOKEN_SECRET=your_access_token_secret
   REFRESH_TOKEN_SECRET=your_refresh_token_secret
   ```

4. Initialize the database:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

### Running the App

#### Using npm

1. Start the development server:

   ```bash
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:3000`.

#### Using Docker

1. Build and start the containers:

   ```bash
   docker-compose up --build
   ```

2. The app will be available at `http://localhost:3000`.

## Project Structure

```
project-root/
├── prisma/                # Prisma schema and migrations
├── src/                   # Application source code
│   ├── app/               # Application modules
│   ├── config/            # Configuration files
│   ├── middlewares/       # Middleware functions
│   ├── types/             # TypeScript type definitions
│   └── utils/             # Utility functions
├── Dockerfile             # Dockerfile for containerizing the app
├── docker-compose.yml     # Docker Compose configuration
├── package.json           # Node.js dependencies and scripts
└── tsconfig.json          # TypeScript configuration
```

## Scripts

- `npm run dev`: Start the development server with hot-reloading.
- `npm run build`: Compile TypeScript to JavaScript.
- `npm run start`: Start the production server.

## License

This project is licensed under the MIT License.
