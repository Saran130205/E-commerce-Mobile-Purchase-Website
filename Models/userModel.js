const db = require("../Config/database");

const User = {
  createUser: (name, email, password) => {
    return new Promise((resolve, reject) => {
      const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";

      db.query(sql, [name, email, password], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  },

  findUserByEmail: (email) => {
    return new Promise((resolve, reject) => {
      const sql = "SELECT * FROM users WHERE email=?";

      db.query(sql, [email], (err, result) => {
        if (err) return reject(err);
        resolve(result[0]);
      });
    });
  },
};

module.exports = User;
