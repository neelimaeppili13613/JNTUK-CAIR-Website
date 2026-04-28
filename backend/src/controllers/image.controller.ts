import { Request, Response } from "express";
import pool from "../config/db";

/* =========================
   GET /api/images?section=
========================= */
export const getImages = async (req: Request, res: Response) => {
  try {
    const { section } = req.query;

    let result;

    if (section) {
      result = await pool.query(
        "SELECT * FROM images WHERE section = $1 ORDER BY uploaded_at DESC",
        [section]
      );
    } else {
      result = await pool.query(
        "SELECT * FROM images ORDER BY uploaded_at DESC"
      );
    }

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching images:", error);
    res.status(500).json({ message: "Failed to fetch images" });
  }
};

/* =========================
   GET /api/images/:id
========================= */
export const getImageById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM images WHERE id = $1",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Image not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching image:", error);
    res.status(500).json({ message: "Failed to fetch image" });
  }
};

/* =========================
   POST /api/images
========================= */
export const createImage = async (req: Request, res: Response) => {
  try {
    const { caption, section, category } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image file is required" });
    }

    const imagePath = `/uploads/images/${req.file.filename}`;

    const result = await pool.query(
      `INSERT INTO images (url, caption, section, category)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        imagePath,
        caption || null,
        section,
        section === "gallery" ? category : null,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error uploading image:", error);
    res.status(500).json({ message: "Failed to upload image" });
  }
};

/* =========================
   PUT /api/images/:id
========================= */
export const updateImage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { caption, section, category } = req.body;

    const result = await pool.query(
      `UPDATE images
       SET caption = $1,
           section = $2,
           category = $3
       WHERE id = $4
       RETURNING *`,
      [
        caption,
        section,
        section === "gallery" ? category : null,
        id,
      ]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Image not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating image:", error);
    res.status(500).json({ message: "Failed to update image" });
  }
};

/* =========================
   DELETE /api/images/:id
========================= */
export const deleteImage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM images WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Image not found" });
    }

    res.json({ message: "Image deleted successfully" });
  } catch (error) {
    console.error("Error deleting image:", error);
    res.status(500).json({ message: "Failed to delete image" });
  }
};

/* =========================
   ⭐ NEW: Editor.js Upload
   POST /api/images/editor-upload
========================= */
export const editorImageUpload = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: 0 });
    }

    const imageUrl = `${process.env.VITE_API_URL}/uploads/images/${req.file.filename}`;

    return res.json({
      success: 1,
      file: {
        url: imageUrl,
      },
    });
  } catch (error) {
    console.error("Editor image upload error:", error);
    return res.status(500).json({ success: 0 });
  }
};