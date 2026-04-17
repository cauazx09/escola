const express = require("express");
const router = express.Router();
const turmasController = require("../Controller/turmasController");

router.get("/", turmasController.getAllTurmas);
router.get("/:id", turmasController.getTurmaById);
router.post("/", turmasController.createTurma);
router.put("/:id", turmasController.updateTurma);
router.delete("/:id", turmasController.deleteTurma);

module.exports = router;
