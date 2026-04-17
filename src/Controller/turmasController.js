const turmasModel = require("../models/turmasModel");


const getAllTurmas = async (req, res) => {
  try {
    const turmas = await turmasModel.getTurmasAll();
    res.status(200).json(turmas);
  } catch (error) {
    console.error("Erro ao obter turmas:", error);
    res.status(500).json({ mensagem: "Erro ao obter turmas" });
  }
};

const getTurmaById = async (req, res) => {
  const { id } = req.params;
  try {
    const turma = await turmasModel.getTurmaById(id);
    if (turma) {
      res.status(200).json(turma);
    } else {
      res.status(404).json({ mensagem: `Turma ${id} não encontrada` });
    }
  } catch (error) {
    console.error(`Erro ao obter turma ${id}:`, error);
    res.status(500).json({ mensagem: "Erro ao obter turma" });
  }
};


const createTurma = async (req, res) => {
  const { id_curso, ano_letivo, periodo } = req.body;


  if (!id_curso || !ano_letivo || !periodo) {
    return res.status(400).json({ mensagem: "Todos os campos (id_curso, ano_letivo, periodo) são obrigatórios" });
  }

  try {

    const novaTurma = await turmasModel.createTurma({ id_curso, ano_letivo, periodo });
    res.status(201).json(novaTurma);
  } catch (error) {
    console.error("Erro ao criar turma:", error);
    res.status(500).json({ mensagem: "Erro ao criar turma" });
  }
};


const updateTurma = async (req, res) => {
  const { id } = req.params;
  const { id_curso, ano_letivo, periodo } = req.body;

  try {

    const turmaAtualizada = await turmasModel.updateTurma(id, { id_curso, ano_letivo, periodo });

    if (turmaAtualizada) {
      res.status(200).json(turmaAtualizada);
    } else {
      res.status(404).json({ mensagem: `Turma ${id} não encontrada` });
    }
  } catch (error) {
    console.error(`Erro ao atualizar turma ${id}:`, error);
    res.status(500).json({ mensagem: "Erro ao atualizar turma" });
  }
};


const deleteTurma = async (req, res) => {
  const { id } = req.params;
  try {
    const turmaExcluida = await turmasModel.deleteTurma(id);
    if (turmaExcluida) {
      res.status(200).json({ mensagem: `Turma ${id} excluída com sucesso` });
    } else {
      res.status(404).json({ mensagem: `Turma ${id} não encontrada` });
    }
  } catch (error) {
    console.error(`Erro ao excluir turma ${id}:`, error);
    res.status(500).json({ mensagem: "Erro ao excluir turma" });
  }
};

module.exports = {
  getAllTurmas,
  getTurmaById,
  createTurma,
  updateTurma,
  deleteTurma,
};