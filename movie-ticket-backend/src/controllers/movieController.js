const MovieModel = require('../models/movieModel');

const MovieController = {
    index: async (req, res) => {
        try {
            const movies = await MovieModel.getAll();
            res.json(movies);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = MovieController;