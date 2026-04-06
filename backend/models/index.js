import mysql from 'mysql2/promise';

// In-memory JSON store
const db = {
  artisans: [
    { id: 1, name: 'Dupont Construction', email: 'contact@dupont.fr', city: 'Lyon', speciality_id: 1, is_top: true, rating: 4.5, about: 'Rénovation de bâtiments anciens' },
    { id: 2, name: 'Martin Plomberie', email: 'contact@martin.fr', city: 'Grenoble', speciality_id: 2, is_top: true, rating: 4.8, about: 'Installations sanitaires' },
    { id: 3, name: 'Élec Pro', email: 'contact@elecpro.fr', city: 'Saint-Étienne', speciality_id: 3, is_top: true, rating: 4.7, about: 'Dépannage 24/7' },
    { id: 4, name: 'Peinture Expert', email: 'contact@peinture.fr', city: 'Lyon', speciality_id: 4, is_top: false, rating: 4.2, about: 'Finitions haut de gamme' },
    { id: 5, name: 'Toit Secure', email: 'contact@toit.fr', city: 'Annecy', speciality_id: 5, is_top: false, rating: 4.6, about: 'Toitures neuves' }
  ],
  categories: [
    { id: 1, name: 'Bâtiment' },
    { id: 2, name: 'Services' },
    { id: 3, name: 'Fabrication' },
    { id: 4, name: 'Alimentation' }
  ],
  specialities: [
    { id: 1, name: 'Maçonnerie', category_id: 1 },
    { id: 2, name: 'Plomberie', category_id: 1 },
    { id: 3, name: 'Électricité', category_id: 1 },
    { id: 4, name: 'Peinture', category_id: 1 },
    { id: 5, name: 'Couvreur', category_id: 1 },
    { id: 6, name: 'Ménage', category_id: 2 },
    { id: 7, name: 'Jardinage', category_id: 2 },
    { id: 8, name: 'Déménagement', category_id: 2 },
    { id: 9, name: 'Couture', category_id: 2 },
    { id: 10, name: 'Ébénisterie', category_id: 3 },
    { id: 11, name: 'Céramique', category_id: 3 },
    { id: 12, name: 'Boulangerie', category_id: 4 },
    { id: 13, name: 'Boucherie', category_id: 4 },
    { id: 14, name: 'Fromagerie', category_id: 4 }
  ]
};

// Artisan model
export const Artisan = {
  findAll: async (conditions) => {
    try {
      let result = db.artisans;
      
      // Filter by search
      if (conditions.search) {
        result = result.filter(a => a.name.toLowerCase().includes(conditions.search.toLowerCase()));
      }
      
      // Filter by category
      if (conditions.category) {
        result = result.filter(a => a.speciality_id === parseInt(conditions.category));
      }
      
      // Filter by speciality
      if (conditions.speciality) {
        result = result.filter(a => a.speciality_id === parseInt(conditions.speciality));
      }
      
      return result.map(row => ({
        id: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        city: row.city,
        speciality_id: row.speciality_id,
        is_top: row.is_top,
        rating: row.rating,
        about: row.about,
        image_url: row.image_url,
        website: row.website
      }));
    } catch (error) {
      console.error('Erreur findAll:', error);
      throw error;
    }
  },

  findById: async (id) => {
    try {
      return db.artisans.find(a => a.id === parseInt(id)) || null;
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
      const id = db.artisans.length + 1;
      db.artisans.push({
        id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        city: data.city,
        speciality_id: data.speciality_id,
        is_top: data.is_top,
        rating: data.rating,
        about: data.about,
        image_url: data.image_url,
        website: data.website
      });
      return { id, ...data };
    } catch (error) {
      console.error('Erreur create:', error);
      throw error;
    }
  }
};

// Category model
export const Category = {
  findAll: async () => {
    return db.categories.map(row => ({
      id: row.id,
      name: row.name
    }));
  },

  findById: async (id) => {
    return db.categories.find(c => c.id === parseInt(id)) || null;
  }
};

// Speciality model
export const Speciality = {
  findAll: async () => {
    return db.specialities.map(row => ({
      id: row.id,
      name: row.name,
      category_id: row.category_id
    }));
  },

  findById: async (id) => {
    return db.specialities.find(s => s.id === parseInt(id)) || null;
  }
};

export default { Artisan, Category, Speciality };
