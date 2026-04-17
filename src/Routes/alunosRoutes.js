const express = require("express");
const router = express.Router();
const alunosController = require("../Controller/alunosController");

router.get("/", alunosController.getAllAlunos);
router.get("/:id", alunosController.getAlunosById);
router.post("/", alunosController.createAluno);
router.put("/:id", alunosController.updateAluno);
router.delete("/:id", alunosController.deleteAluno);

module.exports = router;
