const sequelize = require('./database');
const fs = require('fs');
const path = require('path');

// Synchroniser les modèles avec la base de données SQLite
async function setupDatabase() {
  try {
    // Vérifier si la base de données existe déjà
    const dbFile = path.join(__dirname, '../database.sqlite');
    const dbExists = fs.existsSync(dbFile);
    
    // Synchroniser les modèles
    await sequelize.sync({ force: dbExists ? false : true });
    
    if (!dbExists) {
      console.log('Base de données SQLite créée avec succès.');
      
      // Si c'est une nouvelle base, insérer des données d'exemple
      const { Category, Speciality, Artisan } = require('../models');
      
      // Catégories
      const categories = [
        { name: 'Bâtiment' },
        { name: 'Services' },
        { name: 'Fabrication' },
        { name: 'Alimentation' }
      ];
      
      const createdCategories = await Category.bulkCreate(categories);
      
      // Spécialités
      const specialities = [
        { name: 'Maçonnerie', category_id: createdCategories[0].id },
        { name: 'Plomberie', category_id: createdCategories[0].id },
        { name: 'Électricité', category_id: createdCategories[0].id },
        { name: 'Peinture', category_id: createdCategories[0].id },
        { name: 'Couvreur', category_id: createdCategories[0].id },
        { name: 'Ménage', category_id: createdCategories[1].id },
        { name: 'Jardinage', category_id: createdCategories[1].id },
        { name: 'Déménagement', category_id: createdCategories[1].id },
        { name: 'Couture', category_id: createdCategories[1].id },
        { name: 'Ébénisterie', category_id: createdCategories[2].id },
        { name: 'Céramique', category_id: createdCategories[2].id },
        { name: 'Boulangerie', category_id: createdCategories[3].id },
        { name: 'Boucherie', category_id: createdCategories[3].id },
        { name: 'Fromagerie', category_id: createdCategories[3].id }
      ];
      
      const createdSpecialities = await Speciality.bulkCreate(specialities);
      
      // Artisans
      const artisans = [
        {
          name: 'Dupont Construction',
          rating: 4.5,
          city: 'Lyon',
          about: 'Entreprise de maçonnerie familiale depuis 1985, spécialisée dans la rénovation de bâtiments anciens.',
          email: 'contact@dupont-construction.fr',
          website: 'https://www.dupont-construction.fr',
          speciality_id: createdSpecialities[0].id,
          is_top: true
        },
        {
          name: 'Martin Plomberie',
          rating: 4.8,
          city: 'Grenoble',
          about: 'Plombier certifié avec 15 ans d\'expérience dans les installations sanitaires et chauffage.',
          email: 'contact@martin-plomberie.com',
          website: 'https://www.martin-plomberie.com',
          speciality_id: createdSpecialities[1].id,
          is_top: true
        },
        {
          name: 'Élec Pro',
          rating: 4.7,
          city: 'Saint-Étienne',
          about: 'Électricien professionnel pour particuliers et entreprises. Dépannage 24/7.',
          email: 'contact@elecpro.fr',
          website: 'https://www.elecpro.fr',
          speciality_id: createdSpecialities[2].id,
          is_top: true
        },
        {
          name: 'Peinture Expert',
          rating: 4.2,
          city: 'Lyon',
          about: 'Peintre en bâtiment spécialisé dans les finitions haut de gamme.',
          email: 'contact@peinture-expert.fr',
          website: 'https://www.peinture-expert.fr',
          speciality_id: createdSpecialities[3].id,
          is_top: false
        },
        {
          name: 'Toit Secure',
          rating: 4.6,
          city: 'Annecy',
          about: 'Couvreur professionnel pour toitures neuves et rénovation.',
          email: 'contact@toit-secure.com',
          website: 'https://www.toit-secure.com',
          speciality_id: createdSpecialities[4].id,
          is_top: false
        }
      ];
      
      await Artisan.bulkCreate(artisans);
      console.log('Données d\'exemple insérées avec succès.');
    } else {
      console.log('Base de données SQLite existante utilisée.');
    }
    
    console.log('Connexion à la base de données établie avec succès.');
    return sequelize;
  } catch (error) {
    console.error('Erreur lors de la configuration de la base de données:', error);
    throw error;
  }
}

module.exports = setupDatabase;