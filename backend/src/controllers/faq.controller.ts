import { Request, Response } from "express";
import pool from "../config/db";

// GET /api/faqs
export const getFaqs = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM faq ORDER BY id ASC");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    res.status(500).json({ message: "Failed to fetch FAQs" });
  }
};

// GET /api/faqs/:id
export const getFaqById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM faq WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "FAQ not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching FAQ:", error);
    res.status(500).json({ message: "Failed to fetch FAQ" });
  }
};

// POST /api/faqs
export const createFaq = async (req: Request, res: Response) => {
  try {
    const { question, answer } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ message: "Question and answer are required" });
    }

    const result = await pool.query(
      `INSERT INTO faq (question, answer)
       VALUES ($1, $2)
       RETURNING *`,
      [question, answer]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating FAQ:", error);
    res.status(500).json({ message: "Failed to create FAQ" });
  }
};

// PUT /api/faqs/:id
export const updateFaq = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { question, answer } = req.body;

    const result = await pool.query(
      `UPDATE faq
       SET question = $1, answer = $2
       WHERE id = $3
       RETURNING *`,
      [question, answer, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "FAQ not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating FAQ:", error);
    res.status(500).json({ message: "Failed to update FAQ" });
  }
};

// DELETE /api/faqs/:id
export const deleteFaq = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM faq WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "FAQ not found" });
    }

    res.json({ message: "FAQ deleted successfully" });
  } catch (error) {
    console.error("Error deleting FAQ:", error);
    res.status(500).json({ message: "Failed to delete FAQ" });
  }
};
