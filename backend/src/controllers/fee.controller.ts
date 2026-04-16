import { Request, Response } from "express";
import pool from "../config/db";

//
// ======================
// ADMIN ROUTES (fee_rows)
// ======================
//

// GET /api/admin/fees
export const getFees = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(
      "SELECT * FROM fee_rows ORDER BY section_id, row_order ASC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching fees:", error);
    res.status(500).json({ message: "Failed to fetch fees" });
  }
};

// GET /api/admin/fees/:id
export const getFeeById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM fee_rows WHERE id = $1",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Fee row not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching fee row:", error);
    res.status(500).json({ message: "Failed to fetch fee row" });
  }
};

// POST /api/admin/fees
export const createFee = async (req: Request, res: Response) => {
  try {
    const {
      section_id,
      row_order,
      col1,
      col2,
      col3,
      col4,
      col5,
    } = req.body;

    if (!section_id) {
      return res.status(400).json({ message: "Section ID is required" });
    }

    const result = await pool.query(
      `INSERT INTO fee_rows
       (section_id, row_order, col1, col2, col3, col4, col5)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
      [
        section_id,
        row_order || 0,
        col1 || "",
        col2 || "",
        col3 || "",
        col4 || "",
        col5 || "",
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating fee row:", error);
    res.status(500).json({ message: "Failed to create fee row" });
  }
};

// PUT /api/admin/fees/:id
export const updateFee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const {
      section_id,
      row_order,
      col1,
      col2,
      col3,
      col4,
      col5,
    } = req.body;

    const result = await pool.query(
      `UPDATE fee_rows
       SET section_id = $1,
           row_order = $2,
           col1 = $3,
           col2 = $4,
           col3 = $5,
           col4 = $6,
           col5 = $7
       WHERE id = $8
       RETURNING *`,
      [
        section_id,
        row_order,
        col1,
        col2,
        col3,
        col4,
        col5,
        id,
      ]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Fee row not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating fee row:", error);
    res.status(500).json({ message: "Failed to update fee row" });
  }
};

// DELETE /api/admin/fees/:id
export const deleteFee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM fee_rows WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Fee row not found" });
    }

    res.json({ message: "Fee row deleted successfully" });
  } catch (error) {
    console.error("Error deleting fee row:", error);
    res.status(500).json({ message: "Failed to delete fee row" });
  }
};

//
// ======================
// PUBLIC ROUTE (structured output)
// ======================
//

// GET /api/public/fees
export const getPublicFees = async (_req: Request, res: Response) => {
  try {
    const sections = await pool.query(
      "SELECT * FROM fee_sections ORDER BY id ASC"
    );

    const rows = await pool.query(
      "SELECT * FROM fee_rows ORDER BY section_id, row_order ASC"
    );

    res.json({
      sections: sections.rows,
      rows: rows.rows,
    });
  } catch (error) {
    console.error("Error fetching public fees:", error);
    res.status(500).json({ message: "Failed to fetch fees" });
  }
};