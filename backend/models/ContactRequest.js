module.exports = (sequelize, DataTypes) => {
  const ContactRequest = sequelize.define('ContactRequest', {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Votre nom est requis'
        },
        len: {
          args: [2, 100],
          msg: 'Le nom doit contenir entre 2 et 100 caractères'
        }
      }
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
    subject: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Le sujet est requis'
        },
        len: {
          args: [5, 200],
          msg: 'Le sujet doit contenir entre 5 et 200 caractères'
        }
      }
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'Le message est requis'
        },
        len: {
          args: [10, 1000],
          msg: 'Le message doit contenir entre 10 et 1000 caractères'
        }
      }
    },
    artisan_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'artisans',
        key: 'id'
      }
    },
    status: {
      type: DataTypes.ENUM('pending', 'sent', 'error'),
      defaultValue: 'pending'
    }
  }, {
    tableName: 'contact_requests',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });

  ContactRequest.associate = function(models) {
    ContactRequest.belongsTo(models.Artisan, {
      foreignKey: 'artisan_id',
      as: 'artisan'
    });
  };

  return ContactRequest;
};