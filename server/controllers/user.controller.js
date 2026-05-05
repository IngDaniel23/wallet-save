const bcrypt = require("bcryptjs");
const pool = require("../db");
const jwtGenerator = require("../utils/jwtGenerator");

//USER REGISTRATION CONTROLLER
module.exports.user_register = async (req, res) => {
  try {
    //1. destructure the values from req.body
    let { firstname, lastname, email, phone, password } = req.body;

    if (!firstname || !lastname || !email || !phone || !password) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }

    //2. Get the user from the users database
    const user = await pool.query("SELECT * FROM users WHERE email=$1", [
      email,
    ]);

    //3. check if user already exists and return an error else register the user
    if (user.rows.length !== 0) {
      return res.status(409).json({
        error: "An account with that email address already exists",
      });
    }

    try {
      //encrypt the password before writing/saving it in the database
      const hashedPassword = await bcrypt.hash(password, 10);
      
      //convert the firstname and lastname to be capitalized
      firstname = firstname[0].toUpperCase() + firstname.slice(1).toLowerCase();
      lastname = lastname[0].toUpperCase() + lastname.slice(1).toLowerCase();

      const newUser = await pool.query(
        "INSERT INTO users (firstname, lastname, email, phone, password) VALUES($1, $2, $3, $4, $5) RETURNING *",
        [firstname, lastname, email, phone, hashedPassword]
      );

      //generate a token
      const token = jwtGenerator(newUser.rows[0].user_id);

      res.status(200).json({
        message: "Account created successfully!",
        token,
      });
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({
        error: "Error creating account. Please try again.",
      });
    }
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({
      error: "An unexpected error occurred. Please try again later.",
    });
  }
};

//USER LOGIN CONTROLLER
module.exports.user_login = async (req, res) => {
  try {
    //1. destructure the user details
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required",
      });
    }

    //1. Get the user from the database
    const user = await pool.query("SELECT * FROM users WHERE email=$1", [
      email,
    ]);

    //2. check if user does not exist and return an error else login the user
    if (user.rows.length === 0) {
      return res.status(404).json({
        error: "Invalid email or password",
      });
    }

    //check if the password entered matches the one in the database
    try {
      const validPassword = await bcrypt.compare(password, user.rows[0].password);
      
      if (!validPassword) {
        return res.status(401).json({
          error: "Invalid email or password",
        });
      }

      //generate a token
      const token = jwtGenerator(user.rows[0].user_id);

      res.json({
        message: "Login successful!",
        token,
        user: {
          firstname: user.rows[0].firstname,
          lastname: user.rows[0].lastname,
          email: user.rows[0].email
        }
      });
    } catch (err) {
      console.error("Password comparison error:", err);
      res.status(500).json({
        error: "Error during login. Please try again.",
      });
    }
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({
      error: "An unexpected error occurred. Please try again later.",
    });
  }
};

//USER TOKEN VERIFY
module.exports.user_token_verify = async (req, res) => {
  try {
    res.status(200).json({ authorized: true });
  } catch (err) {
    console.error("Token verification error:", err);
    res.status(500).json({
      error: "Error verifying token.",
    });
  }
};
