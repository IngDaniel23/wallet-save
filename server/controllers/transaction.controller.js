const pool = require("../db");

// Get all transactions for a user with pagination
exports.getTransactions = async (req, res) => {
  try {
    const userId = req.user;
    const { page = 1, limit = 10, startDate, endDate } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT t.*, c.name as category_name, c.icon as category_icon, c.color as category_color 
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.category_id
      WHERE t.user_id = $1
    `;
    const queryParams = [userId];

    if (startDate && endDate) {
      query += " AND t.date BETWEEN $2 AND $3";
      queryParams.push(startDate, endDate);
    }

    query += " ORDER BY t.date DESC LIMIT $" + (queryParams.length + 1) + " OFFSET $" + (queryParams.length + 2);
    queryParams.push(limit, offset);

    const transactions = await pool.query(query, queryParams);

    // Get total count for pagination
    const totalCount = await pool.query(
      "SELECT COUNT(*) FROM transactions WHERE user_id = $1",
      [userId]
    );

    res.json({
      transactions: transactions.rows,
      total: parseInt(totalCount.rows[0].count),
      totalPages: Math.ceil(totalCount.rows[0].count / limit),
      currentPage: parseInt(page)
    });
  } catch (err) {
    console.error("Error getting transactions:", err);
    res.status(500).json({ error: "Error al obtener las transacciones" });
  }
};

// Get balance and statistics
exports.getBalance = async (req, res) => {
  try {
    const userId = req.user;
    const { startDate, endDate } = req.query;

    let query = `
      SELECT 
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as total_income,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as total_expenses,
        COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE -amount END), 0) as balance
      FROM transactions 
      WHERE user_id = $1
    `;
    const queryParams = [userId];

    if (startDate && endDate) {
      query += " AND date BETWEEN $2 AND $3";
      queryParams.push(startDate, endDate);
    }

    const balance = await pool.query(query, queryParams);

    // Get category totals
    const categoryTotals = await pool.query(`
      SELECT 
        c.name, 
        c.icon,
        c.color,
        c.type,
        SUM(t.amount) as total
      FROM transactions t
      JOIN categories c ON t.category_id = c.category_id
      WHERE t.user_id = $1
      GROUP BY c.category_id
      ORDER BY total DESC
    `, [userId]);

    res.json({
      ...balance.rows[0],
      categories: categoryTotals.rows
    });
  } catch (err) {
    console.error("Error getting balance:", err);
    res.status(500).json({ error: "Error al obtener el balance" });
  }
};

// Create a new transaction
exports.createTransaction = async (req, res) => {
  try {
    const userId = req.user;
    const { category_id, amount, type, description, date } = req.body;

    if (!category_id || !amount || !type) {
      return res.status(400).json({ error: "Categoría, monto y tipo son requeridos" });
    }

    // Validate type
    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ error: "Tipo de transacción inválido" });
    }

    // Validate category exists and belongs to user or is default
    const category = await pool.query(
      "SELECT * FROM categories WHERE category_id = $1 AND (user_id IS NULL OR user_id = $2)",
      [category_id, userId]
    );

    if (category.rows.length === 0) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }

    // Validate category type matches transaction type
    if (category.rows[0].type !== type) {
      return res.status(400).json({ error: "El tipo de categoría no coincide con el tipo de transacción" });
    }

    const newTransaction = await pool.query(
      "INSERT INTO transactions (user_id, category_id, amount, type, description, date) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [userId, category_id, amount, type, description, date || new Date()]
    );

    res.status(201).json(newTransaction.rows[0]);
  } catch (err) {
    console.error("Error creating transaction:", err);
    res.status(500).json({ error: "Error al crear la transacción" });
  }
};

// Update a transaction
exports.updateTransaction = async (req, res) => {
  try {
    const userId = req.user;
    const transactionId = req.params.id;
    const { category_id, amount, description, date } = req.body;

    if (!category_id || !amount) {
      return res.status(400).json({ error: "Categoría y monto son requeridos" });
    }

    // Check if transaction exists and belongs to user
    const transaction = await pool.query(
      "SELECT * FROM transactions WHERE transaction_id = $1 AND user_id = $2",
      [transactionId, userId]
    );

    if (transaction.rows.length === 0) {
      return res.status(404).json({ error: "Transacción no encontrada" });
    }

    const updatedTransaction = await pool.query(
      "UPDATE transactions SET category_id = $1, amount = $2, description = $3, date = $4 WHERE transaction_id = $5 AND user_id = $6 RETURNING *",
      [category_id, amount, description, date, transactionId, userId]
    );

    res.json(updatedTransaction.rows[0]);
  } catch (err) {
    console.error("Error updating transaction:", err);
    res.status(500).json({ error: "Error al actualizar la transacción" });
  }
};

// Delete a transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const userId = req.user;
    const transactionId = req.params.id;

    // Check if transaction exists and belongs to user
    const transaction = await pool.query(
      "SELECT * FROM transactions WHERE transaction_id = $1 AND user_id = $2",
      [transactionId, userId]
    );

    if (transaction.rows.length === 0) {
      return res.status(404).json({ error: "Transacción no encontrada" });
    }

    await pool.query(
      "DELETE FROM transactions WHERE transaction_id = $1 AND user_id = $2",
      [transactionId, userId]
    );

    res.json({ message: "Transacción eliminada exitosamente" });
  } catch (err) {
    console.error("Error deleting transaction:", err);
    res.status(500).json({ error: "Error al eliminar la transacción" });
  }
}; 