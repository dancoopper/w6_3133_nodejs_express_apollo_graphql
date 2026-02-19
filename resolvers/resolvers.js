import MovieModel from '../models/Movie.js';

// Resolvers define the technique for fetching the types defined in the schema.
const resolvers = {
    Query: {
        // Resolver for fetching all movies
        movies: async () => {
            try {
                const movies = await MovieModel.find();
                return movies;
            } catch (error) {
                throw new Error('Error fetching movies: ' + error.message);
            }
        },

        // Resolver for fetching a single movie by ID
        movie: async (_, { id }) => {
            try {
                const movie = await MovieModel.findById(id);
                if (!movie) {
                    throw new Error('Movie not found');
                }
                return movie;
            } catch (error) {
                throw new Error('Error fetching movie: ' + error.message);
            }
        },

        movieByDirector: async (_, { director_name }) => {
            try {
                const movie = await MovieModel.find({ director_name });
                if (movie.length === 0) {
                    throw new Error('Movie not found');
                }
                return movie;
            } catch (error) {
                throw new Error('Error fetching movie: ' + error.message);
            }
        }
    },

    Mutation: {
        // Resolver for creating a new movie
        createMovie: async (_, args) => {
            try {
                const movie = new MovieModel(args);
                const savedMovie = await movie.save();
                return savedMovie;
            } catch (error) {
                throw new Error('Error creating movie: ' + error.message);
            }
        },

        // Resolver for updating an existing movie
        updateMovie: async (_, { id, ...updates }) => {
            try {
                const movie = await MovieModel.findByIdAndUpdate(
                    id,
                    { ...updates },
                    { new: true, runValidators: true }
                );
                if (!movie) {
                    throw new Error('Movie not found');
                }
                return movie;
            } catch (error) {
                throw new Error('Error updating movie: ' + error.message);
            }
        },

        // Resolver for deleting a movie
        deleteMovie: async (_, { id }) => {
            try {
                const movie = await MovieModel.findByIdAndDelete(id);
                if (!movie) {
                    throw new Error('Movie not found');
                }
                return 'Movie deleted successfully';
            } catch (error) {
                throw new Error('Error deleting movie: ' + error.message);
            }
        }
    }
};

export default resolvers;