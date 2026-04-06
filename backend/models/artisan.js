const mysql = require('mysql2/promise');

const Artisan = {
  findAll: async (conditions) => {
    try {
      const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'trouve_ton_artisan',
        port: 3306
      });
      
      const [rows] = await connection.execute('SELECT * FROM artisans', conditions);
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
        'SELECT * FROM artisans WHERE id = ?',
        [id]
      );
      connection.end();
      return rows[0];
    } catch (error) {
      console.error('Erreur findById:', error);
      throw error;
    }
  },

  findByPk: async (id) => {
    return Artisan.findById(id);
  },

  create: async (data) => {
    try {
      const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'trouve_ton_artisan',
        port: 3306
      });
      
      const result = await connection.execute(
        'INSERT INTO artisans (name, email, phone, city, speciality_id, is_top, rating, about, image_url, website) VALUES ?',
        [[
          data.name,
          data.email,
          data.phone,
          data.city,
          data.speciality_id,
          data.is_top,
          data.rating,
          data.about,
          data.image_url,
          data.website
        ]]
      );
      connection.end();
      return {
        id: result[0][0],
        ...data
      };
    } catch (error) {
      console.error('Erreur create:', error);
      throw error;
    }
  }
};

module.exports = Artisan;
