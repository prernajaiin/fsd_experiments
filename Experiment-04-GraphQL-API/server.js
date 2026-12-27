const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Sample data
const students = [
    { id: 1, name: 'Prerna', branch: 'ECE' },
    { id: 2, name: 'Rahul', branch: 'CSE' }
];

// GraphQL Schema
const schema = buildSchema(`
    type Student {
        id: Int
        name: String
        branch: String
    }

    type Query {
        hello: String
        getStudents: [Student]
    }
`);

// Resolver functions
const root = {
    hello: () => {
        return 'Welcome to GraphQL API!';
    },

    getStudents: () => {
        return students;
    }
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log('GraphQL Server running at http://localhost:4000/graphql');
});