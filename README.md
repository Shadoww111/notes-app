# 📝 Notes App

A markdown-powered notes app with tags, colors, pinning and archiving.

Built with React, Node.js, Express and MariaDB.

## Features

- create, edit, delete notes
- markdown support in notes
- color-coded notes
- tag system for organization
- pin important notes
- archive old notes
- search across all notes
- JWT authentication

## Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| Database | MariaDB |
| Auth | JWT |
| ORM | Sequelize |

## Setup

### Prerequisites

- Node.js >= 18
- MariaDB (or Docker)

### Database

```bash
# option 1: docker
docker-compose up -d

# option 2: manual
mysql -u root -p
CREATE DATABASE notes_app;
CREATE USER 'notes_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON notes_app.* TO 'notes_user'@'localhost';
```

### Install & Run

```bash
# server
cd server
cp .env.example .env  # edit with your db creds
npm install
npm run dev

# client (new terminal)
cd client
npm install
npm run dev
```

Open http://localhost:5173

## API

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | register |
| POST | /api/auth/login | login |
| GET | /api/auth/me | current user |
| GET | /api/notes | list notes |
| POST | /api/notes | create note |
| PUT | /api/notes/:id | update note |
| DELETE | /api/notes/:id | delete note |
| GET | /api/tags | list tags |
| DELETE | /api/tags/:id | delete tag |

## License

MIT
