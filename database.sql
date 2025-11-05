CREATE DATABASE IF NOT EXISTS musiconline1 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE musiconline1;

-- ==================== USERS ====================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  profile_image VARCHAR(255),
  bio LONGTEXT,
  status ENUM('VERIFY','ACTIVE','BLOCKED') DEFAULT 'VERIFY',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==================== ROLES ====================
CREATE TABLE roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  role_name ENUM('ROLE_ADMIN','ROLE_ARTIST','ROLE_USER') NOT NULL
);
INSERT INTO musiconline1.roles (role_name)
VALUES
('ROLE_ADMIN'),
('ROLE_ARTIST'),
('ROLE_USER');


-- ==================== USER_ROLE ====================
CREATE TABLE user_role (
  user_id INT,
  role_id INT,
  PRIMARY KEY (user_id, role_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);

-- ==================== ALBUMS ====================
CREATE TABLE albums (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  release_date DATETIME,
  artist_id INT,
  cover_image VARCHAR(255),
  type ENUM('FREE','PREMIUM') DEFAULT 'FREE',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (artist_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ==================== SONGS ====================
CREATE TABLE songs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  duration TIME,
  album_id INT,
  file_url VARCHAR(255),
  views BIGINT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE CASCADE
);

-- ==================== PLAYLISTS ====================
CREATE TABLE playlists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  user_id INT,
  is_public BIT(1) DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ==================== PLAYLIST_SONG ====================
CREATE TABLE playlist_song (
  playlist_id INT,
  song_id INT,
  added_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (playlist_id, song_id),
  FOREIGN KEY (playlist_id) REFERENCES playlists(id) ON DELETE CASCADE,
  FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
);

-- ==================== WISHLISTS ====================
CREATE TABLE wishlists (
  user_id INT,
  song_id INT,
  PRIMARY KEY (user_id, song_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
);

-- ==================== COMMENTS ====================
CREATE TABLE comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  song_id INT,
  content VARCHAR(255),
  parent_id INT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE,
  FOREIGN KEY (parent_id) REFERENCES comments(id) ON DELETE CASCADE
);

-- ==================== GENRES ====================
CREATE TABLE genres (
  id INT AUTO_INCREMENT PRIMARY KEY,
  genre_name VARCHAR(255) NOT NULL
);

-- ==================== SONG_GENRE ====================
CREATE TABLE song_genre (
  song_id INT,
  genre_id INT,
  PRIMARY KEY (song_id, genre_id),
  FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE,
  FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE CASCADE
);

-- ==================== DOWNLOADS ====================
CREATE TABLE downloads (
  user_id INT,
  song_id INT,
  added_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, song_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE
);

-- ==================== SUBSCRIPTIONS ====================
CREATE TABLE subscriptions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  plan ENUM('FREE','PREMIUM','ARTIST') DEFAULT 'FREE',
  start_time DATETIME,
  end_time DATETIME,
  status ENUM('ACTIVE','EXPIRED','CANCELLED') DEFAULT 'ACTIVE',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ==================== SUBSCRIPTION_PLAN ====================
CREATE TABLE subscription_plan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  plan_name VARCHAR(255),
  price DOUBLE DEFAULT 0,
  duration_days INT,
  descriptions TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==================== PAYMENTS ====================
CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  plan_id INT,
  transition_id VARCHAR(255),
  amount DOUBLE,
  payment_method ENUM('PAYPAL','CREDIT_CARD','MOMO','ZALO_PAY'),
  payment_status ENUM('PENDING','COMPLETED','FAILED','REFUNDED') DEFAULT 'PENDING',
  payment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (plan_id) REFERENCES subscription_plan(id) ON DELETE CASCADE
);

-- ==================== SONG_HISTORIES ====================
CREATE TABLE song_histories (
  song_id INT,
  user_id INT,
  played_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (song_id, user_id),
  FOREIGN KEY (song_id) REFERENCES songs(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ==================== BANNERS ====================
CREATE TABLE banners (
  id INT AUTO_INCREMENT PRIMARY KEY,
  url VARCHAR(255),
  position VARCHAR(100)
);
