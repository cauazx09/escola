const cursosModel = require("../models/cursosModel");

// LISTAR TODOS OS CURSOS
const getAllCursos = async (req, res) => {
  try {
    const cursos = await cursosModel.getAllCursos();
    res.status(200).json(cursos);
  } catch (error) {
    console.error("Erro ao obter cursos:", error);
    res.status(500).json({ mensagem: "Erro ao obter cursos" });
  }
};

// OBTER UM CURSO POR ID
const getCursoById = async (req, res) => {
  const { id } = req.params;
  try {
    const curso = await cursosModel.getCursoById(id);
    if (curso) {
      res.status(200).json(curso);
    } else {
      res.status(404).json({ mensagem: `Curso ${id} não encontrado` });
    }
  } catch (error) {
    console.error(`Erro ao obter curso ${id}:`, error);
    res.status(500).json({ mensagem: "Erro ao obter curso" });
  }
};

// CRIAR NOVO CURSO
const createCurso = async (req, res) => {
  const { nome_curso } = req.body;

  if (!nome_curso) {
    return res.status(400).json({ mensagem: "O campo 'nome_curso' é obrigatório" });
  }

  try {
    // Passando como objeto para o modelo conseguir ler curso.nome_curso
    const novoCurso = await cursosModel.createCurso({ nome_curso });
    res.status(201).json(novoCurso);
  } catch (error) {
    console.error("Erro ao criar curso:", error);
    if (error.code === "23505") {
      return res.status(409).json({ mensagem: "Este curso já está cadastrado" });
    }
    res.status(500).json({ mensagem: "Erro ao criar curso" });
  }
};

// ATUALIZAR CURSO EXISTENTE
const updateCurso = async (req, res) => {
  const { id } = req.params;
  const { nome_curso } = req.body;

  if (!nome_curso) {
    return res.status(400).json({ mensagem: "O campo 'nome_curso' é obrigatório" });
  }

  try {
    // Passando id e o objeto com o novo nome
    const cursoAtualizado = await cursosModel.updateCurso(id, { nome_curso });

    if (cursoAtualizado) {
      res.status(200).json(cursoAtualizado);
    } else {
      res.status(404).json({ mensagem: `Curso ${id} não encontrado` });
    }
  } catch (error) {
    console.error(`Erro ao atualizar curso ${id}:`, error);
    if (error.code === "23505") {
      return res.status(409).json({ mensagem: "Já existe um curso com este nome" });
    }
    res.status(500).json({ mensagem: "Erro ao atualizar curso" });
  }
};

// EXCLUIR CURSO
const deleteCurso = async (req, res) => {
  const { id } = req.params;
  try {
    const cursoExcluido = await cursosModel.deleteCurso(id);
    if (cursoExcluido) {
      res.status(200).json({ mensagem: `Curso ${id} excluído com sucesso` });
    } else {
      res.status(404).json({ mensagem: `Curso ${id} não encontrado` });
    }
  } catch (error) {
    console.error(`Erro ao excluir curso ${id}:`, error);
    res.status(500).json({ mensagem: "Erro ao excluir curso" });
  }
};

module.exports = {
  getAllCursos,
  getCursoById,
  createCurso,
  updateCurso,
  deleteCurso,
};