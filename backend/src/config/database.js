const mongoose = require('mongoose');
const mysql = require('mysql2/promise');
require('dotenv').config();

// MongoDB Connection
const connectMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    console.error('MongoDB Connection Error:', error);
    process.exit(1);
  }
};

// MySQL Connection Pool
let mysqlPool;

const connectMySQL = async () => {
  try {
    mysqlPool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      port: parseInt(process.env.MYSQL_PORT) || 3306,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    // Test connection
    const conn = await mysqlPool.getConnection();
    await conn.ping();
    conn.release();
    
    console.log('MySQL Connected Successfully');
    return mysqlPool;
  } catch (error) {
    console.error('MySQL Connection Error:', error);
    process.exit(1);
  }
};

const getMySQLPool = () => mysqlPool;

module.exports = {
  connectMongoDB,
  connectMySQL,
  getMySQLPool
};
