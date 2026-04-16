import { Request, Response } from "express";
import pool from "../config/db";

/**
 * GET /api/menus
 */
export const getMenus = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(
      "SELECT * FROM menus ORDER BY position ASC"
    );
    res.json(result.rows);
  } catch {
    res.status(500).json({ message: "Failed to fetch menus" });
  }
};

/**
 * POST /api/menus
 */
export const createMenu = async (req: Request, res: Response) => {
  try {
    const { name, slug, position, is_active } = req.body;

    if (!name || !slug || position === undefined) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const result = await pool.query(
      `INSERT INTO menus (name, slug, position, is_active)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, slug, position, is_active ?? true]
    );

    res.status(201).json(result.rows[0]);
  } catch {
    res.status(500).json({ message: "Failed to create menu" });
  }
};

/**
 * PUT /api/menus/:id
 */
export const updateMenu = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, slug, position, is_active } = req.body;

    const result = await pool.query(
      `UPDATE menus
       SET name=$1, slug=$2, position=$3, is_active=$4
       WHERE id=$5
       RETURNING *`,
      [name, slug, position, is_active, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Menu not found" });
    }

    res.json(result.rows[0]);
  } catch {
    res.status(500).json({ message: "Failed to update menu" });
  }
};

/**
 * DELETE /api/menus/:id
 */
export const deleteMenu = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM menus WHERE id=$1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Menu not found" });
    }

    res.json({ message: "Menu deleted successfully" });
  } catch {
    res.status(500).json({ message: "Failed to delete menu" });
  }
};
