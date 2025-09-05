const { v4: uuidv4 } = require('uuid');

let posts = [
  {
    id: uuidv4(),
    title: "Hello World",
    content: "This is my first blog post!",
    author: "Alice",
  }
];

module.exports = { posts };
