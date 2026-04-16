import { Request, Response } from "express";
import pool from "../config/db";

// GET /api/page-sections (admin listing)
export const getAllSections = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(
      "SELECT * FROM page_sections ORDER BY page_group, sort_order"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching sections:", error);
    res.status(500).json({ message: "Failed to fetch sections" });
  }
};

// GET /api/page-sections/key/:key (public)
export const getSectionByKey = async (req: Request, res: Response) => {
  try {
    const { key } = req.params;
    const result = await pool.query(
      "SELECT * FROM page_sections WHERE section_key = $1 AND is_active = true",
      [key]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Section not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching section:", error);
    res.status(500).json({ message: "Failed to fetch section" });
  }
};

// GET /api/page-sections/group/:group (public batch)
export const getSectionsByGroup = async (req: Request, res: Response) => {
  try {
    const { group } = req.params;
    const result = await pool.query(
      "SELECT * FROM page_sections WHERE page_group = $1 AND is_active = true ORDER BY sort_order",
      [group]
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching sections by group:", error);
    res.status(500).json({ message: "Failed to fetch sections" });
  }
};

// PUT /api/page-sections/:id (admin)
export const updateSection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, content, is_active, sort_order } = req.body;

    const result = await pool.query(
      `UPDATE page_sections
       SET title = COALESCE($1, title),
           content = COALESCE($2, content),
           is_active = COALESCE($3, is_active),
           sort_order = COALESCE($4, sort_order),
           updated_at = NOW()
       WHERE id = $5
       RETURNING *`,
      [title, content ? JSON.stringify(content) : null, is_active, sort_order, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Section not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating section:", error);
    res.status(500).json({ message: "Failed to update section" });
  }
};

// POST /api/page-sections (admin)
export const createSection = async (req: Request, res: Response) => {
  try {
    const { page_group, section_key, title, content, sort_order, is_active } = req.body;

    if (!page_group || !section_key || !title) {
      return res.status(400).json({ message: "page_group, section_key, and title are required" });
    }

    const result = await pool.query(
      `INSERT INTO page_sections (page_group, section_key, title, content, sort_order, is_active)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [page_group, section_key, title, JSON.stringify(content || {}), sort_order || 0, is_active !== false]
    );

    res.status(201).json(result.rows[0]);
  } catch (error: any) {
    console.error("Error creating section:", error);
    if (error.code === "23505") {
      return res.status(400).json({ message: "Section key already exists for this group" });
    }
    res.status(500).json({ message: "Failed to create section" });
  }
};
