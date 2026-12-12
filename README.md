# Around the U.S. — Express API

A RESTful API for managing users and photo cards, built with **Node.js, Express, TypeScript, MongoDB, and Mongoose** as part of the TripleTen Software Development program.

The API stores data in MongoDB and provides endpoints to create, retrieve, update, and delete users and cards. It also supports liking and unliking cards. Mongoose schemas validate the data, while controllers, routes, and middleware keep the application organized.

## Features

- **Users:** Retrieve all users, retrieve the current user, or find a user by ID.
- **User management:** Create users and update the current user's profile or avatar.
- **Cards:** Retrieve all cards, create cards, and delete cards.
- **Likes:** Like and unlike cards.
- **Like status:** Card responses include an `isLiked` boolean indicating whether the current user has liked the card.
- **Data validation:** Mongoose validates user and card fields, including avatar and image URLs.
- **Error handling:** Centralized error middleware handles validation errors, invalid IDs, missing resources, and unknown routes.
- **TypeScript:** Static typing is used throughout the application.

## Technologies

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- ES Modules
- TSX
- ESLint
- Prettier

## Getting Started

### Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/carlos-garcia98/web_project_around_express.git
   ```

2. Move into the project directory:

   ```bash
   cd web_project_around_express
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start MongoDB locally. The application connects to the `aroundb` database using:

   ```
   mongodb://127.0.0.1:27017/aroundb
   ```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server with TSX watch mode. |
| `npm run build` | Compiles the TypeScript source files into the `dist/` directory. |
| `npm start` | Starts the compiled application from `dist/app.js`. |
| `npm run lint` | Runs ESLint on the `src/` directory. |

The server listens on port **3000**.

## API Endpoints

Base URL: `http://localhost:3000`

### Users

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/users` | Retrieves all users. |
| GET | `/users/me` | Retrieves the current user. |
| GET | `/users/:id` | Retrieves a user by ID. |
| POST | `/users` | Creates a user. |
| PATCH | `/users/me` | Updates the current user's name and about fields. |
| PATCH | `/users/me/avatar` | Updates the current user's avatar. |

### Cards

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/cards` | Retrieves all cards. |
| POST | `/cards` | Creates a card. |
| DELETE | `/cards/:id` | Deletes a card by ID. |
| PUT | `/cards/:id/likes` | Adds a like to a card. |
| DELETE | `/cards/:id/likes` | Removes the current user's like from a card. |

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

## Data Models and Validation

### User

- `name`: required string, 2–30 characters.
- `about`: required string, 2–30 characters.
- `avatar`: required string containing a URL.

### Card

- `name`: required string, 2–30 characters.
- `link`: required string containing an image URL.
- `owner`: required ObjectId referencing a user.
- `likes`: array of user ObjectIds; empty by default.
- `createdAt`: creation date, generated with `Date.now` by default.

The `avatar` and `link` fields are validated using regular expressions.

## Error Handling

The API returns JSON error responses with a `message` property.

| Status | Description |
| --- | --- |
| 400 | Invalid request data or an invalid resource ID. |
| 404 | The requested user, card, or route does not exist. |
| 500 | Unexpected server error. |

## Authentication Note

This project uses the temporary authorization middleware required for the project: it assigns a fixed user ID to `req.user` on every request. This is a development-stage mechanism, not a production authentication system.

## Project Structure

```
web_project_around_express/
├── src/
│   ├── controllers/
│   │   ├── cards.ts
│   │   └── users.ts
│   ├── middleware/
│   │   ├── error-handler.ts
│   │   └── routeNotFound.ts
│   ├── models/
│   │   ├── card.ts
│   │   └── user.ts
│   ├── routes/
│   │   ├── cards.ts
│   │   ├── index.ts
│   │   └── users.ts
│   ├── types/
│   │   └── express/
│   │       └── index.d.ts
│   └── app.ts
├── .editorconfig
├── .gitignore
├── eslint.config.js
├── package.json
├── tsconfig.json
└── README.md
```
