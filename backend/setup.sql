SHOW DATABASES;
CREATE DATABASE IF NOT EXISTS trouve_ton_artisan;
USE trouve_ton_artisan;
CREATE TABLE IF NOT EXISTS artisans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  rating DECIMAL(3,2) DEFAULT 0.00,
  is_top BOOLEAN DEFAULT FALSE,
  about TEXT
);
INSERT INTO artisans (name, rating, is_top, about) VALUES
  ('Jean Dupont', 4.5, TRUE, 'Menuisier'),
  ('Marie Martin', 4.2, TRUE, 'Charpentier'),
  ('Pierre Bernard', 4.0, FALSE, 'Maçon');
SELECT * FROM artisans;