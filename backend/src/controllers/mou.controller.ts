import { Request, Response } from "express";
import pool from "../config/db";

// GET /api/mous
export const getMous = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM mou ORDER BY signed_date DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching MOUs:", error);
    res.status(500).json({ message: "Failed to fetch MOUs" });
  }
};

// GET /api/mous/:id
export const getMouById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM mou WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "MOU not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching MOU:", error);
    res.status(500).json({ message: "Failed to fetch MOU" });
  }
};

// POST /api/mous
export const createMou = async (req: Request, res: Response) => {
  try {
    const { org_name, signed_date, mou_type, description } = req.body;

    if (!org_name) {
      return res.status(400).json({ message: "Organization name is required" });
    }

    const result = await pool.query(
      `INSERT INTO mou (org_name, signed_date, mou_type, description)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [org_name, signed_date || null, mou_type || null, description || null]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating MOU:", error);
    res.status(500).json({ message: "Failed to create MOU" });
  }
};

// PUT /api/mous/:id
export const updateMou = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { org_name, signed_date, mou_type, description } = req.body;

    const result = await pool.query(
      `UPDATE mou
       SET org_name = $1, signed_date = $2, mou_type = $3, description = $4
       WHERE id = $5
       RETURNING *`,
      [org_name, signed_date, mou_type, description, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "MOU not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating MOU:", error);
    res.status(500).json({ message: "Failed to update MOU" });
  }
};

// DELETE /api/mous/:id
export const deleteMou = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM mou WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "MOU not found" });
    }

    res.json({ message: "MOU deleted successfully" });
  } catch (error) {
    console.error("Error deleting MOU:", error);
    res.status(500).json({ message: "Failed to delete MOU" });
  }
};
