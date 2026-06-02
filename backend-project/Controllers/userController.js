import db from "../config/db.js";
import bcrypt from "bcryptjs";

// SIGNUP
export const signup = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // check email
    const checkQuery = "SELECT * FROM users WHERE email = ?";

    db.query(checkQuery, [email], async (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.length > 0) {
        return res.status(400).json({
          message: "Email already exists",
        });
      }

      // hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      const insertQuery =
        "INSERT INTO users(name, email, password) VALUES (?, ?, ?)";

      db.query(
        insertQuery,
        [name, email, hashedPassword],
        (err, data) => {
          if (err) {
            return res.status(500).json(err);
          }

          res.status(201).json({
            message: "User registered successfully",
          });
        }
      );
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

// LOGIN
export const login = (req, res) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM users WHERE email = ?";

  db.query(query, [email], async (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const user = result[0];

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  });
};

// GET ALL USERS
export const getUsers = (req, res) => {
  const query = "SELECT id, name, email FROM users";

  db.query(query, (err, data) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(200).json(data);
  });
};

// UPDATE USER
export const updateUser = (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  const query =
    "UPDATE users SET name = ?, email = ? WHERE id = ?";

  db.query(query, [name, email, id], (err, data) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(200).json({
      message: "User updated successfully",
    });
  });
};

// DELETE USER
export const deleteUser = (req, res) => {
  const { id } = req.params;

  const query = "DELETE FROM users WHERE id = ?";

  db.query(query, [id], (err, data) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.status(200).json({
      message: "User deleted successfully",
    });
  });
};	