import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import { buildSchema } from 'graphql';
import cors from 'cors'

// 1. Define Schema
const schema = buildSchema(`
  type User {
    id: ID
    name: String
    age: Int
  }
  
  type Query {
    hello: String
    user(id: ID!): User
    users: [User]
  }
`);

// 2. Sample data
const users = [
  { id: 1, name: 'Alice', age: 25 },
  { id: 2, name: 'Bob', age: 30 },
  { id: 3, name: 'Charlie', age: 28 },
];

// 3. Define Resolvers (functions that return data)
const root = {
  hello: () => 'Hello, GraphQL World! 👋',
  user: ({ id }) => users.find(user => user.id == id),
  users: () => users,
};

// 4. Setup Express + GraphQL endpoint
const app = express();

app.use(cors({
  origin: 'http://localhost:5173', // frontend URL
}))

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true, // Enables GraphQL UI
  })
);

app.listen(5000, () => {
  console.log("🚀 Server running at http://localhost:5000/graphql");
})

