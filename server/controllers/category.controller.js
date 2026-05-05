const pool = require("../db");

// Get all categories for a user
exports.getCategories = async (req, res) => {
  try {
    const userId = req.user;
    const categories = await pool.query(
      "SELECT * FROM categories WHERE user_id IS NULL OR user_id = $1 ORDER BY name",
      [userId]
    );
    res.json(categories.rows);
  } catch (err) {
    console.error("Error getting categories:", err);
    res.status(500).json({ error: "Error al obtener las categorías" });
  }
};

// Create a new category
exports.createCategory = async (req, res) => {
  try {
    const userId = req.user;
    const { name, type, icon, color } = req.body;

    if (!name || !type || !icon || !color) {
      return res.status(400).json({ error: "Todos los campos son requeridos" });
    }

    // Validate type
    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ error: "Tipo de categoría inválido" });
    }

    // Check if category already exists for user
    const existingCategory = await pool.query(
      "SELECT * FROM categories WHERE user_id = $1 AND name = $2 AND type = $3",
      [userId, name, type]
    );

    if (existingCategory.rows.length > 0) {
      return res.status(409).json({ error: "Ya existe una categoría con ese nombre" });
    }

    const newCategory = await pool.query(
      "INSERT INTO categories (user_id, name, type, icon, color) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [userId, name, type, icon, color]
    );

    res.status(201).json(newCategory.rows[0]);
  } catch (err) {
    console.error("Error creating category:", err);
    res.status(500).json({ error: "Error al crear la categoría" });
  }
};

// Update a category
exports.updateCategory = async (req, res) => {
  try {
    const userId = req.user;
    const categoryId = req.params.id;
    const { name, icon, color } = req.body;

    if (!name || !icon || !color) {
      return res.status(400).json({ error: "Todos los campos son requeridos" });
    }

    // Check if category exists and belongs to user
    const category = await pool.query(
      "SELECT * FROM categories WHERE category_id = $1 AND (user_id = $2 OR user_id IS NULL)",
      [categoryId, userId]
    );

    if (category.rows.length === 0) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }

    const updatedCategory = await pool.query(
      "UPDATE categories SET name = $1, icon = $2, color = $3 WHERE category_id = $4 AND (user_id = $5 OR user_id IS NULL) RETURNING *",
      [name, icon, color, categoryId, userId]
    );

    res.json(updatedCategory.rows[0]);
  } catch (err) {
    console.error("Error updating category:", err);
    res.status(500).json({ error: "Error al actualizar la categoría" });
  }
};

// Delete a category
exports.deleteCategory = async (req, res) => {
  try {
    const userId = req.user;
    const categoryId = req.params.id;

    // Check if category exists and belongs to user
    const category = await pool.query(
      "SELECT * FROM categories WHERE category_id = $1 AND user_id = $2",
      [categoryId, userId]
    );

    if (category.rows.length === 0) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }

    // Check if category is being used in transactions
    const transactions = await pool.query(
      "SELECT * FROM transactions WHERE category_id = $1 LIMIT 1",
      [categoryId]
    );

    if (transactions.rows.length > 0) {
      return res.status(400).json({ 
        error: "No se puede eliminar la categoría porque tiene transacciones asociadas" 
      });
    }

    await pool.query(
      "DELETE FROM categories WHERE category_id = $1 AND user_id = $2",
      [categoryId, userId]
    );

    res.json({ message: "Categoría eliminada exitosamente" });
  } catch (err) {
    console.error("Error deleting category:", err);
    res.status(500).json({ error: "Error al eliminar la categoría" });
  }
}; 