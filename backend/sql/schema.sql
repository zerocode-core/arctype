-- Create arctype DB schema
CREATE DATABASE IF NOT EXISTS arctype CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE arctype;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  description TEXT,
  repo_url VARCHAR(512),
  live_url VARCHAR(512),
  tech VARCHAR(255),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blog (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  excerpt TEXT,
  content LONGTEXT,
  published_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS resume (
  id INT AUTO_INCREMENT PRIMARY KEY,
  json LONGTEXT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  message TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Sample seed data
INSERT INTO projects (title, slug, description, repo_url, live_url, tech) VALUES
('ARCTYPE Demo Project', 'arctype-demo', 'A demo project for ARCTYPE portfolio', 'https://github.com/yourname/arctype-demo', '', 'Node.js,Three.js');

INSERT INTO blog (title, slug, excerpt, content, published_at) VALUES
('Welcome to ARCTYPE', 'welcome', 'Intro to the ARCTYPE portfolio.', '<p>This is a starter blog post. Replace this content.</p>', NOW());

INSERT INTO resume (json) VALUES
('{ "name": "Your Name", "title": "Full Stack + AI Developer", "summary": "Replace with your summary", "work": [], "education": [] }');