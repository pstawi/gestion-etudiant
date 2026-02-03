-- ============================================
-- Base gestion_etudiants - Système scolaire (MySQL)
-- ============================================
-- Exécuter ce script dans MySQL pour créer la base et les tables.
-- Exemple : mysql -u root -p < database/init.sql
-- Ou ouvrir dans MySQL Workbench / phpMyAdmin et exécuter.

CREATE DATABASE IF NOT EXISTS gestion_etudiants
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE gestion_etudiants;

-- --------------------------------------------
-- Table etudiants
-- --------------------------------------------
DROP TABLE IF EXISTS inscriptions;
DROP TABLE IF EXISTS etudiants;
DROP TABLE IF EXISTS cours;

CREATE TABLE etudiants (
  id             INT          NOT NULL AUTO_INCREMENT,
  firstName      VARCHAR(100) NOT NULL,
  lastName        VARCHAR(100) NOT NULL,
  email           VARCHAR(255) NOT NULL,
  dateOfBirth     DATE         DEFAULT NULL,
  etudiantNumber  VARCHAR(20)  NOT NULL,
  createdAt       DATETIME     DEFAULT NULL,
  updatedAt       DATETIME     DEFAULT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY etudiants_email_unique (email),
  UNIQUE KEY etudiants_number_unique (etudiantNumber)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------
-- Table cours
-- --------------------------------------------
CREATE TABLE cours (
  id           INT          NOT NULL AUTO_INCREMENT,
  code         VARCHAR(20)  NOT NULL,
  name         VARCHAR(200) NOT NULL,
  description  TEXT         DEFAULT NULL,
  credits      INT          NOT NULL,
  maxEtudiants INT          NOT NULL,
  createdAt    DATETIME     DEFAULT NULL,
  updatedAt    DATETIME     DEFAULT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY cours_code_unique (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------
-- Table inscriptions
-- --------------------------------------------
CREATE TABLE inscriptions (
  id              INT            NOT NULL AUTO_INCREMENT,
  dateInscription DATE           NOT NULL,
  note            DECIMAL(5,2)   DEFAULT NULL,
  etudiantId      INT            NOT NULL,
  coursId         INT            NOT NULL,
  createdAt       DATETIME       DEFAULT NULL,
  updatedAt       DATETIME       DEFAULT NULL,
  PRIMARY KEY (id),
  KEY inscriptions_etudiant_id (etudiantId),
  KEY inscriptions_cours_id (coursId),
  CONSTRAINT inscriptions_etudiant_fk
    FOREIGN KEY (etudiantId)
    REFERENCES etudiants (id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT inscriptions_cours_fk
    FOREIGN KEY (coursId)
    REFERENCES cours (id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  UNIQUE KEY inscriptions_unique_etudiant_cours (etudiantId, coursId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------
-- Données de démonstration (optionnel)
-- --------------------------------------------
INSERT INTO etudiants (firstName, lastName, email, dateOfBirth, etudiantNumber, createdAt, updatedAt) VALUES
  ('Jean', 'Dupont', 'jean.dupont@example.com', '2000-05-15', 'ETU001', NOW(), NOW()),
  ('Marie', 'Martin', 'marie.martin@example.com', '2001-08-22', 'ETU002', NOW(), NOW()),
  ('Pierre', 'Bernard', 'pierre.bernard@example.com', '1999-12-10', 'ETU003', NOW(), NOW());

INSERT INTO cours (code, name, description, credits, maxEtudiants, createdAt, updatedAt) VALUES
  ('MATH101', 'Mathématiques Fondamentales', 'Introduction aux concepts mathématiques de base', 6, 30, NOW(), NOW()),
  ('INFO201', 'Programmation Web', 'Apprentissage des technologies web modernes', 5, 25, NOW(), NOW()),
  ('PHYS301', 'Physique Quantique', 'Cours avancé sur la mécanique quantique', 8, 20, NOW(), NOW());

INSERT INTO inscriptions (dateInscription, note, etudiantId, coursId, createdAt, updatedAt) VALUES
  ('2024-09-01', 15.5, 1, 1, NOW(), NOW()),
  ('2024-09-01', 18.0, 1, 2, NOW(), NOW()),
  ('2024-09-02', NULL, 2, 1, NOW(), NOW()),
  ('2024-09-02', 16.5, 2, 2, NOW(), NOW()),
  ('2024-09-03', NULL, 3, 3, NOW(), NOW());
