module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define('Category', {
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: {
          msg: 'Le nom de la catégorie est requis'
        },
        len: {
          args: [2, 50],
          msg: 'Le nom doit contenir entre 2 et 50 caractères'
        }
      }
    }
  }, {
    tableName: 'categories',
    timestamps: false
  });

  Category.associate = function(models) {
    Category.hasMany(models.Speciality, {
      foreignKey: 'category_id',
      as: 'specialities'
    });
  };

  return Category;
};