# GraphQL Blog API

A simple GraphQL API for managing blog posts. This API provides functionality to create, read, update, and delete blog posts with a clean and intuitive GraphQL interface.

## Features

- Create, read, update, and delete blog posts
- Query for all posts or a specific post by ID
- Built with Express.js and Apollo Server
- In-memory data storage (using a simple array)
- UUID-based ID generation for posts

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

## Usage

### Running the Development Server

To start the development server:

```bash
npm run dev
```

or to automatically restart on file changes:

```bash
npm run start:dev
```

The GraphQL server will be available at `http://localhost:400` and the GraphQL Playground will be accessible at `http://localhost:400/graphql`.

### GraphQL Schema

#### Types

- `Post`:
  - `id`: ID! (Unique identifier)
  - `title`: String! (Post title)
  - `content`: String! (Post content)
  - `author`: String (Author of the post)

#### Queries

- `posts`: Returns a list of all blog posts
- `post(id: ID)`: Returns a specific post by ID

#### Mutations

- `createPost(title: String!, content: String!, author: String!)`: Creates a new post
- `updatePost(id: ID!, title: String, content: String)`: Updates an existing post
- `deletePost(id: ID!)`: Deletes a post by ID

### Example Queries and Mutations

#### Query all posts:

```graphql
query {
  posts {
    id
    title
    content
    author
  }
}
```

#### Query a specific post:

```graphql
query {
  post(id: "some-uuid-here") {
    id
    title
    content
    author
  }
}
```

#### Create a new post:

```graphql
mutation {
  createPost(title: "My New Post", content: "This is the content of my post", author: "John Doe") {
    id
    title
    content
    author
  }
}
```

#### Update a post:

```graphql
mutation {
  updatePost(id: "some-uuid-here", title: "Updated Title", content: "Updated content here") {
    id
    title
    content
    author
  }
}
```

#### Delete a post:

```graphql
mutation {
  deletePost(id: "some-uuid-here")
}
```

## Project Structure

```
graphql-blog-api/
├── index.js          # Main server file
├── schema.js         # GraphQL schema definition and resolvers
├── data.js           # Sample data and in-memory storage
├── package.json      # Project dependencies and scripts
└── README.md         # This file
```

## Technologies Used

- [Express.js](https://expressjs.com/) - Web application framework
- [Apollo Server](https://www.apollographql.com/docs/apollo-server/) - GraphQL server implementation
- [GraphQL](https://graphql.org/) - Query language for APIs
- [UUID](https://github.com/uuidjs/uuid) - For generating unique IDs

## Scripts

- `npm run dev` - Start the development server
- `npm run start:dev` - Start the server with auto-restart on file changes
- `npm test` - Run tests (currently just an echo command)

## License

This project is licensed under the ISC License.