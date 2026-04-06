const mysql = require('mysql2/promise');

const Speciality = {
  findAll: async () => {
    try {
      const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'trouve_ton_artisan',
        port: 3306
      });
      
      const [rows] = await connection.execute('SELECT * FROM specialities');
      connection.end();
      return rows;
    } catch (error) {
      console.error('Erreur findAll:', error);
      throw error;
    }
  },

  findById: async (id) => {
    try {
      const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'trouve_ton_artisan',
        port: 3306
      });
      
      const [rows] = await connection.execute(
        'SELECT * FROM specialities WHERE id = ?',
        [id]
      );
      connection.end();
      return rows[0];
    } catch (error) {
      console.error('Erreur findById:', error);
      throw error;
    }
  }
};

module.exports = Speciality;
