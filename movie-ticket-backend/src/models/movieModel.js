const db = require('../config/db');

const MovieModel = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM movies');
        return rows;
    }
};

module.exports = MovieModel;