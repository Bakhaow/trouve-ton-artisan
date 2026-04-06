-- Create Database
CREATE DATABASE IF NOT EXISTS trouve_ton_artisan;
USE trouve_ton_artisan;

-- Categories Table
CREATE TABLE categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Specialities Table
CREATE TABLE specialities (
  id INT PRIMARY KEY AUTO_INCREMENT,
  category_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  UNIQUE KEY uk_category_name (category_id, name),
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Artisans Table
CREATE TABLE artisans (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  phone VARCHAR(20),
  city VARCHAR(100) NOT NULL,
  speciality_id INT,
  is_top TINYINT DEFAULT 0,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  about TEXT,
  image_url VARCHAR(255),
  website VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (speciality_id) REFERENCES specialities(id) ON DELETE SET NULL,
  INDEX idx_is_top (is_top),
  INDEX idx_rating (rating DESC),
  INDEX idx_city (city),
  INDEX idx_speciality (speciality_id)
);

-- Contacts Table
CREATE TABLE contacts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(200),
  message TEXT NOT NULL,
  artisan_id INT,
  status ENUM('sent', 'read', 'replied', 'archived') DEFAULT 'sent',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (artisan_id) REFERENCES artisans(id) ON DELETE SET NULL
);

-- Insert Sample Data

-- Categories
INSERT INTO categories (name, description) VALUES
('Bâtiment', 'Maçonnerie, charpente, menuiserie, etc.'),
('Électricité', 'Installation, dépannage électrique'),
('Plomberie', 'Installation sanitaire, chauffage'),
('Menuiserie', 'Meubles sur mesure, portes, fenêtres'),
('Jardinage', 'Paysage, arboriculture, aménagement extérieur');

-- Specialities
INSERT INTO specialities (category_id, name) VALUES
(1, 'Maçonnerie'),
(1, 'Charpente'),
(2, 'Installation électrique'),
(2, 'Dépannage électrique'),
(3, 'Installation sanitaire'),
(3, 'Chauffage'),
(4, 'Meubles sur mesure'),
(4, 'Portes et fenêtres'),
(5, 'Paysage'),
(5, 'Arboriculture');

-- Artisans
INSERT INTO artisans (name, email, phone, city, speciality_id, is_top, rating, about, image_url) VALUES
('Dupont Construction', 'dupont@exemple.com', '06 12 34 56 78', 'Lyon', 1, 1, 4.5, 'Entreprise de maçonnerie familiale depuis 1985', 'https://example.com/images/artisan1.jpg'),
('Martin Plomberie', 'martin@exemple.com', '06 87 65 43 21', 'Grenoble', 5, 1, 4.8, 'Plombier certifié avec 15 ans d\'expérience', 'https://example.com/images/artisan2.jpg'),
('Élec Pro', 'elec@exemple.com', '06 98 76 54 32', 'Saint-Étienne', 2, 1, 4.7, 'Électricien professionnel pour particuliers et entreprises', 'https://example.com/images/artisan3.jpg'),
('Bernard Menuiserie', 'bernard@exemple.com', '06 54 32 10 98', 'Villeurbanne', 4, 1, 4.6, 'Menuisier artisanal spécialisé dans les portes et fenêtres', 'https://example.com/images/artisan4.jpg'),
('Garnier Jardinage', 'garnier@exemple.com', '06 11 22 33 44', 'Lyon', 5, 1, 4.9, 'Jardinier passionné avec 20 ans d\'expérience', 'https://example.com/images/artisan5.jpg'),
('Robert Charpente', 'robert@exemple.com', '06 77 88 99 00', 'Grenoble', 2, 0, 4.3, 'Charpentier spécialisé dans les structures bois', 'https://example.com/images/artisan6.jpg');
