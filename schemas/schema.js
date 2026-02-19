import { gql } from 'graphql-tag';

// Schema defines the structure of the data that can be queried and mutated.
const typeDefs = gql`
    type Movie {
        id: ID!
        name: String!
        director_name: String!
        production_house: String!
        release_date: String!
        rating: Float!
    }

    type Query {
        movies: [Movie]
        movie(id: ID!): Movie
        movieByDirector(director_name: String!): [Movie]
    }

    type Mutation {
        createMovie(name: String!, director_name: String!, production_house: String!, release_date: String!, rating: Float!): Movie
        updateMovie(id: ID!, name: String, director_name: String, production_house: String, release_date: String, rating: Float): Movie
        deleteMovie(id: ID!): String
    }
`;

export default typeDefs;
