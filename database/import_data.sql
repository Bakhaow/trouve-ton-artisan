-- Script SQL complet pour Trouve ton artisan
-- Ce script crée la base de données, les tables et insère les données

-- Création de la base de données
CREATE DATABASE IF NOT EXISTS trouve_ton_artisan;
USE trouve_ton_artisan;

-- Table des catégories
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des spécialités
CREATE TABLE IF NOT EXISTS specialities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
  INDEX idx_category (category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des artisans
CREATE TABLE IF NOT EXISTS artisans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  rating DECIMAL(2,1) NOT NULL CHECK (rating BETWEEN 0 AND 5),
  city VARCHAR(50) NOT NULL,
  about TEXT,
  email VARCHAR(100) NOT NULL,
  website VARCHAR(255),
  image VARCHAR(255),
  speciality_id INT NOT NULL,
  is_top BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (speciality_id) REFERENCES specialities(id) ON DELETE CASCADE,
  INDEX idx_speciality (speciality_id),
  INDEX idx_name (name),
  INDEX idx_city (city)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des demandes de contact
CREATE TABLE IF NOT EXISTS contact_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  artisan_id INT NOT NULL,
  status ENUM('pending', 'sent', 'error') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (artisan_id) REFERENCES artisans(id) ON DELETE CASCADE,
  INDEX idx_artisan (artisan_id),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Données d'exemple pour les catégories
INSERT IGNORE INTO categories (id, name) VALUES
(1, 'Bâtiment'),
(2, 'Services'),
(3, 'Fabrication'),
(4, 'Alimentation');

-- Données d'exemple pour les spécialités
INSERT IGNORE INTO specialities (id, name, category_id) VALUES
(1, 'Maçonnerie', 1),
(2, 'Plomberie', 1),
(3, 'Électricité', 1),
(4, 'Peinture', 1),
(5, 'Couvreur', 1),
(6, 'Ménage', 2),
(7, 'Jardinage', 2),
(8, 'Déménagement', 2),
(9, 'Couture', 2),
(10, 'Ébénisterie', 3),
(11, 'Céramique', 3),
(12, 'Boulangerie', 4),
(13, 'Boucherie', 4),
(14, 'Fromagerie', 4);

-- Données d'exemple pour les artisans
INSERT IGNORE INTO artisans (id, name, rating, city, about, email, website, image, speciality_id, is_top) VALUES
(1, 'Dupont Construction', 4.5, 'Lyon', 'Entreprise de maçonnerie familiale depuis 1985, spécialisée dans la rénovation de bâtiments anciens.', 'contact@dupont-construction.fr', 'https://www.dupont-construction.fr', 'https://example.com/images/artisan1.jpg', 1, TRUE),
(2, 'Martin Plomberie', 4.8, 'Grenoble', 'Plombier certifié avec 15 ans d\'expérience dans les installations sanitaires et chauffage.', 'contact@martin-plomberie.com', 'https://www.martin-plomberie.com', 'https://example.com/images/artisan2.jpg', 2, TRUE),
(3, 'Élec Pro', 4.7, 'Saint-Étienne', 'Électricien professionnel pour particuliers et entreprises. Dépannage 24/7.', 'contact@elecpro.fr', 'https://www.elecpro.fr', 'https://example.com/images/artisan3.jpg', 3, TRUE),
(4, 'Peinture Expert', 4.2, 'Lyon', 'Peintre en bâtiment spécialisé dans les finitions haut de gamme.', 'contact@peinture-expert.fr', 'https://www.peinture-expert.fr', 'https://example.com/images/artisan4.jpg', 4, FALSE),
(5, 'Toit Secure', 4.6, 'Annecy', 'Couvreur professionnel pour toitures neuves et rénovation.', 'contact@toit-secure.com', 'https://www.toit-secure.com', 'https://example.com/images/artisan5.jpg', 5, FALSE),
(6, 'Nettoyage Express', 4.3, 'Villeurbanne', 'Service de ménage professionnel pour particuliers et bureaux.', 'contact@nettoyage-express.fr', 'https://www.nettoyage-express.fr', 'https://example.com/images/artisan6.jpg', 6, FALSE),
(7, 'Jardin Zen', 4.9, 'Lyon', 'Création et entretien de jardins par un paysagiste passionné.', 'contact@jardin-zen.fr', 'https://www.jardin-zen.fr', 'https://example.com/images/artisan7.jpg', 7, FALSE),
(8, 'Déménageurs Pro', 4.4, 'Grenoble', 'Déménagement rapide et sécurisé dans toute la région.', 'contact@deménageurs-pro.com', 'https://www.demenageurs-pro.com', 'https://example.com/images/artisan8.jpg', 8, FALSE),
(9, 'Couture Fine', 4.5, 'Saint-Étienne', 'Retouches et créations sur mesure par une couturière expérimentée.', 'contact@couture-fine.fr', NULL, 'https://example.com/images/artisan9.jpg', 9, FALSE),
(10, 'Bois Noble', 4.7, 'Annecy', 'Ébénisterie d\'art et restauration de meubles anciens.', 'contact@bois-noble.fr', 'https://www.bois-noble.fr', 'https://example.com/images/artisan10.jpg', 10, FALSE);
(2, 'Martin Plomberie', 4.8, 'Grenoble', 'Plombier certifié avec 15 ans d\'expérience dans les installations sanitaires et chauffage.', 'contact@martin-plomberie.com', 'https://www.martin-plomberie.com', 2, TRUE),
(3, 'Élec Pro', 4.7, 'Saint-Étienne', 'Électricien professionnel pour particuliers et entreprises. Dépannage 24/7.', 'contact@elecpro.fr', 'https://www.elecpro.fr', 3, TRUE),
(4, 'Peinture Expert', 4.2, 'Lyon', 'Peintre en bâtiment spécialisé dans les finitions haut de gamme.', 'contact@peinture-expert.fr', 'https://www.peinture-expert.fr', 4, FALSE),
(5, 'Toit Secure', 4.6, 'Annecy', 'Couvreur professionnel pour toitures neuves et rénovation.', 'contact@toit-secure.com', 'https://www.toit-secure.com', 5, FALSE),
(6, 'Nettoyage Express', 4.3, 'Villeurbanne', 'Service de ménage professionnel pour particuliers et bureaux.', 'contact@nettoyage-express.fr', 'https://www.nettoyage-express.fr', 6, FALSE),
(7, 'Jardin Zen', 4.9, 'Lyon', 'Création et entretien de jardins par un paysagiste passionné.', 'contact@jardin-zen.fr', 'https://www.jardin-zen.fr', 7, FALSE),
(8, 'Déménageurs Pro', 4.4, 'Grenoble', 'Déménagement rapide et sécurisé dans toute la région.', 'contact@deménageurs-pro.com', 'https://www.demenageurs-pro.com', 8, FALSE),
(9, 'Couture Fine', 4.5, 'Saint-Étienne', 'Retouches et créations sur mesure par une couturière expérimentée.', 'contact@couture-fine.fr', NULL, 9, FALSE),
(10, 'Bois Noble', 4.7, 'Annecy', 'Ébénisterie d\'art et restauration de meubles anciens.', 'contact@bois-noble.fr', 'https://www.bois-noble.fr', 10, FALSE);

-- Vérification des données
SELECT COUNT(*) as total_categories FROM categories;
SELECT COUNT(*) as total_specialities FROM specialities;
SELECT COUNT(*) as total_artisans FROM artisans;
SELECT COUNT(*) as total_contact_requests FROM contact_requests;

-- Fin du script
