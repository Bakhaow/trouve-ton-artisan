import { Artisan, Speciality, Category } from '../models/index.js';
import { Op } from 'sequelize';

export default {
  getAllArtisans: async (req, res) => {
    try {
      const { search, category, speciality } = req.query;
      
      const where = {};
      
      if (search) {
        where.name = { [Op.like]: `%${search}%` };
      }
      
      const include = [{
        model: Speciality,
        as: 'speciality',
        include: [{ model: Category, as: 'category' }]
      }];
      
      if (category) {
        where.speciality = { category_id: category };
      }
      
      if (speciality) {
        where.speciality_id = speciality;
      }
      
      const artisans = await Artisan.findAll({
        where,
        include,
        order: [['rating', 'DESC']]
      });
      
      res.json({
        success: true,
        data: artisans
      });
    } catch (error) {
      console.error('Erreur getAllArtisans:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur serveur'
      });
    }
  },

  searchArtisans: async (req, res) => {
    try {
      const { q } = req.query;
      
      const where = {
        name: { [Op.like]: `%${q}%` }
      };
      
      const include = [{
        model: Speciality,
        as: 'speciality',
        include: [{ model: Category, as: 'category' }]
      }];
      
      const artisans = await Artisan.findAll({
        where,
        include,
        order: [['rating', 'DESC']],
        limit: 10
      });
      
      res.json({
        success: true,
        data: artisans
      });
    } catch (error) {
      console.error('Erreur searchArtisans:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur serveur'
      });
    }
  },

  getArtisansByCategorie: async (req, res) => {
    try {
      const { cat } = req.params;
      
      const where = {
        speciality: { category_id: cat }
      };
      
      const include = [{
        model: Speciality,
        as: 'speciality',
        include: [{ model: Category, as: 'category' }]
      }];
      
      const artisans = await Artisan.findAll({
        where,
        include,
        order: [['rating', 'DESC']],
        limit: 10
      });
      
      res.json({
        success: true,
        data: artisans
      });
    } catch (error) {
      console.error('Erreur getArtisansByCategorie:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur serveur'
      });
    }
  },

  getTopArtisans: async (req, res) => {
    try {
      const artisans = await Artisan.findAll({
        where: { is_top: true },
        include: [{
          model: Speciality,
          as: 'speciality',
          include: [{ model: Category, as: 'category' }]
        }],
        limit: 3,
        order: [['rating', 'DESC']]
      });
      
      res.json({
        success: true,
        data: artisans
      });
    } catch (error) {
      console.error('Erreur getTopArtisans:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur serveur'
      });
    }
  },

  getArtisanById: async (req, res) => {
    try {
      const artisan = await Artisan.findByPk(req.params.id, {
        include: [{
          model: Speciality,
          as: 'speciality',
          include: [{ model: Category, as: 'category' }]
        }]
      });
      
      if (!artisan) {
        return res.status(404).json({
          success: false,
          message: 'Artisan non trouvé'
        });
      }
      
      res.json({
        success: true,
        data: artisan
      });
    } catch (error) {
      console.error('Erreur getArtisanById:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur serveur'
      });
    }
  }
};
