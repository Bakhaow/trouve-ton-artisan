module.exports = (sequelize, DataTypes) => {
  const Speciality = sequelize.define('Speciality', {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Le nom de la spécialité est requis'
        },
        len: {
          args: [2, 100],
          msg: 'Le nom doit contenir entre 2 et 100 caractères'
        }
      }
    },
    category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'categories',
        key: 'id'
      }
    }
  }, {
    tableName: 'specialities',
    timestamps: false
  });

  Speciality.associate = function(models) {
    Speciality.belongsTo(models.Category, {
      foreignKey: 'category_id',
      as: 'category'
    });
    
    Speciality.hasMany(models.Artisan, {
      foreignKey: 'speciality_id',
      as: 'artisans'
    });
  };

  return Speciality;
};