CREATE DATABASE IF NOT EXISTS ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
GRANT ALL PRIVILEGES ON ecommerce_db.* TO 'laravel_user'@'%';
FLUSH PRIVILEGES;