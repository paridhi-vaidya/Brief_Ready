
import express from "express";
import db from "../config/db.js";

const router = express.Router();

// Save a project brief
router.post("/", async (req, res) => {
  try {
    const {
      title,
      original_request,
      confirmed,
      unclear,
      missing,
      questions,
      deliverables,
      clarity_score,
      project_risks = [],
      acceptance_criteria = []
    } = req.body;

    if (!original_request?.trim()) {
      return res.status(400).json({
        message: "Original project request is required."
      });
    }

    const sql = `
      INSERT INTO briefs (
        title,
        original_request,
        confirmed,
        unclear,
        missing,
        questions,
        deliverables,
        clarity_score,
        project_risks,
        acceptance_criteria
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.execute(sql, [
      title || "Untitled Brief",
      original_request,
      JSON.stringify(confirmed || []),
      JSON.stringify(unclear || []),
      JSON.stringify(missing || []),
      JSON.stringify(questions || []),
      JSON.stringify(deliverables || []),
      clarity_score || 0,
      JSON.stringify(project_risks),
      JSON.stringify(acceptance_criteria)
    ]);

    res.status(201).json({
      message: "Brief saved successfully.",
      briefId: result.insertId
    });

  } catch (error) {
    console.error("Save brief error:", error);
    res.status(500).json({
      message: "Could not save brief."
    });
  }
});

// Get all saved briefs
router.get("/", async (req, res) => {
  try {
    const [briefs] = await db.execute(
      "SELECT * FROM briefs ORDER BY created_at DESC"
    );

    res.json(briefs);

  } catch (error) {
    console.error("Fetch briefs error:", error);
    res.status(500).json({
      message: "Could not fetch briefs."
    });
  }
});


// Delete a saved project brief
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.execute(
      "DELETE FROM briefs WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Brief not found."
      });
    }

    res.json({
      message: "Brief deleted successfully."
    });

  } catch (error) {
    console.error("Delete brief error:", error);

    res.status(500).json({
      message: "Could not delete brief."
    });
  }
});


export default router;
