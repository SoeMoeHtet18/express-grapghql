const { gql } = require('apollo-server-express');
const { posts } = require('./data');
const { v4: uuidv4 } = require('uuid');

const typeDefs = gql`
    type Post {
        id: ID!
        title: String!
        content: String!
        author: String
    }

    type Query {
        posts: [Post!]!
        post(id: ID): Post
    }

    type Mutation {
        createPost(title: String!, content: String!, author: String!): Post!
        updatePost(id: ID!, title: String, content: String): Post!
        deletePost(id: ID!): Boolean
    }
`;

const resolvers = {
    Query: {
        posts: () => posts,
        post: (_, { id }) => posts.find(post => post.id === id),
    },
    Mutation: {
        createPost: (_, { title, content, author }) => {
            const newPost = { id: uuidv4(), title, content, author };
            posts.push(newPost);
            return newPost;
        },
        updatePost: (_, { id, title, content }) => {
            const post = posts.find(p => p.id === id);
            if(!post) return null;
            if(title) post.title = title;
            if(content) post.content = content;
            return post;
        },
        deletePost: (_, { id }) => {
            const index = posts.findIndex(p => p.id === id)
            if(index === -1) return false;
            posts.splice(index, 1);
            return true;
        }
    }
}

module.exports = { typeDefs, resolvers };