# Tripleten web_project_around_express

# Around the U.S. — Express API

## Project Description

This project is a RESTful API built with **Node.js, Express, TypeScript, MongoDB, and Mongoose** as part of the TripleTen Software Development program.

The API provides endpoints to manage users and photo cards. It uses MongoDB for data persistence and Mongoose schemas to define data structure and validation. The codebase is organized into routes, controllers, models, and middleware to keep responsibilities separated and the application maintainable.

## Features

- **Users API:** Retrieve all users, get a user by ID, and retrieve the current user.
- **User management:** Create users and update the current user's profile information or avatar.
- **Cards API:** Retrieve all cards and create new cards.
- **Likes:** Like and remove likes from cards.
- **Data validation:** Use Mongoose schemas to validate user and card data.
- **Error handling:** Handle missing routes and centralize application errors.
- **Static file serving:** Serve static files from the `public` directory.
- **TypeScript:** Use static typing to improve code reliability and maintainability.

## Technologies Used

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JavaScript (ES Modules)
- ESLint
- Prettier
- TSX

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- npm (included with Node.js)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/carlos-garcia98/web_project_around_express.git
   ```

2. Navigate to the project directory:

   ```bash
   cd web_project_around_express
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Make sure MongoDB is running locally. The application connects to:

   ```
   mongodb://127.0.0.1:27017/aroundb
   ```

### Running the Application

Start the development server with:

```bash
npm run dev
```

The server listens on port **3000**.

To compile the TypeScript source code:

```bash
npm run build
```

To start the compiled application:

```bash
npm start
```

To run ESLint:

```bash
npm run lint
```

## API Endpoints

All endpoints are served from the local server at `http://localhost:3000`.

### Users

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/users` | Retrieve all users. |
| GET | `/users/me` | Retrieve the current user. |
| GET | `/users/:id` | Retrieve a specific user by ID. |
| POST | `/users` | Create a new user. |
| PATCH | `/users/me` | Update the current user's name and about information. |
| PATCH | `/users/me/avatar` | Update the current user's avatar URL. |

### Cards

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/cards` | Retrieve all cards. |
| POST | `/cards` | Create a new card. |
| PUT | `/cards/:id/likes` | Like a card. |
| DELETE | `/cards/:id/likes` | Remove a like from a card. |

### Request Body Examples

Create a user (`POST /users`):

```json
{
  "name": "Jacques Cousteau",
  "about": "Explorer",
  "avatar": "https://example.com/avatar.jpg"
}
```

Create a card (`POST /cards`):

```json
{
  "name": "Yosemite Valley",
  "link": "https://example.com/yosemite.jpg"
}
```

Update the current user's profile (`PATCH /users/me`):

```json
{
  "name": "Jacques Cousteau",
  "about": "Adventurer"
}
```

Update the current user's avatar (`PATCH /users/me/avatar`):

```json
{
  "avatar": "https://example.com/new-avatar.jpg"
}
```

## Error Handling

The API returns JSON error responses. Common status codes include:

- **400 Bad Request:** Invalid data or an invalid resource ID.
- **404 Not Found:** The requested user, card, or route does not exist.
- **500 Internal Server Error:** An unexpected server-side error occurred.

## Project Structure

```
src/
├── app.ts
├── controllers/
│   ├── cards.ts
│   └── users.ts
├── middleware/
│   ├── error-handler.ts
│   └── routeNotFound.ts
├── models/
│   ├── card.ts
│   └── user.ts
├── routes/
│   ├── cards.ts
│   ├── index.ts
│   └── users.ts
└── types/
    └── express/
```
