const artisanController = {
  getAllArtisans: async (req, res) => {
    try {
      const { search, category, speciality } = req.query;
      
      const artisans = await artisanModel.findAll();
      
      // Filter based on query params
      const filteredArtisans = artisans.filter((artisan) => {
        let match = true;
        
        if (search && !artisan.name.toLowerCase().includes(search.toLowerCase())) {
          match = false;
        }
        
        if (category && artisan.speciality_id && artisan.speciality_id !== category) {
          match = false;
        }
        
        if (speciality && artisan.speciality_id !== parseInt(speciality)) {
          match = false;
        }
        
        return match;
      });
      
      res.json({
        success: true,
        data: filteredArtisans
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
      
      const artisans = await artisanModel.findAll();
      const searchResults = artisans.filter((artisan) => {
        return artisan.name.toLowerCase().includes(q.toLowerCase()) ||
               (artisan.about && artisan.about.toLowerCase().includes(q.toLowerCase()));
      });
      
      res.json({
        success: true,
        data: searchResults.slice(0, 10)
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
      
      const artisans = await artisanModel.findAll();
      const filteredArtisans = artisans.filter((artisan) => {
        return artisan.speciality_id === parseInt(cat);
      });
      
      res.json({
        success: true,
        data: filteredArtisans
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
      const artisans = await artisanModel.findAll();
      const topArtisans = artisans
        .filter((artisan) => artisan.is_top)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3);
      
      res.json({
        success: true,
        data: topArtisans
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
      const { id } = req.params;
      
      const artisan = await artisanModel.findById(parseInt(id));
      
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

module.exports = artisanController;
