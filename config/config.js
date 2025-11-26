// Memuat variabel .env ke process.env
// Pastikan Anda sudah menjalankan: npm install dotenv
require('dotenv').config();

// Ini adalah konfigurasi database Anda
// Ini memberi tahu Sequelize cara terhubung ke database
// berdasarkan lingkungan (development, test, production)
module.exports = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT
  },
  test: {
    username: process.env.DB_USER_TEST, // Sebaiknya gunakan db terpisah untuk tes
    password: process.env.DB_PASS_TEST,
    database: process.env.DB_NAME_TEST,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT
  },
  production: {
    username: process.env.DB_USER_PROD, // Gunakan variabel env produksi
    password: process.env.DB_PASS_PROD,
    database: process.env.DB_NAME_PROD,
    host: process.env.DB_HOST_PROD,
    port: process.env.DB_PORT_PROD,
    dialect: process.env.DB_DIALECT
  }
};