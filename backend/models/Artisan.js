module.exports = (sequelize, DataTypes) => {
  const Artisan = sequelize.define('Artisan', {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Le nom de l\'artisan est requis'
        },
        len: {
          args: [2, 100],
          msg: 'Le nom doit contenir entre 2 et 100 caractères'
        }
      }
    },
    rating: {
      type: DataTypes.DECIMAL(2, 1),
      allowNull: false,
      validate: {
        min: {
          args: [0],
          msg: 'La note doit être supérieure ou égale à 0'
        },
        max: {
          args: [5],
          msg: 'La note doit être inférieure ou égale à 5'
        }
      }
    },
    city: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'La ville est requise'
        },
        len: {
          args: [2, 50],
          msg: 'La ville doit contenir entre 2 et 50 caractères'
        }
      }
    },
    about: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        isEmail: {
          msg: 'L\'email doit être valide'
        }
      }
    },
    website: {
      type: DataTypes.STRING(255),
      allowNull: true,
      validate: {
        isUrl: {
          msg: 'L\'URL du site web doit être valide'
        }
      }
    },
    speciality_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'specialities',
        key: 'id'
      }
    },
    is_top: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  }, {
    tableName: 'artisans',
    timestamps: false
  });

  Artisan.associate = function(models) {
    Artisan.belongsTo(models.Speciality, {
      foreignKey: 'speciality_id',
      as: 'speciality'
    });
    
    Artisan.hasMany(models.ContactRequest, {
      foreignKey: 'artisan_id',
      as: 'contact_requests'
    });
  };

  return Artisan;
};