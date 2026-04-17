const alunosModel = require("../models/alunosModel");

const getAllAlunos = async (req, res) => {
  try {
    const alunos = await alunosModel.getAllAlunos();
    res.status(200).json(alunos);
  } catch (error) {
    console.error("Erro ao obter alunos:", error);
    res.status(500).json({ error: "Erro ao obter alunos" });
  }
};

const getAlunosById = async (req, res) => {
    const { id } = req.params;
    try {
        const aluno = await alunosModel.getAlunoById(id);
        if (aluno) {
            res.status(200).json(aluno);
        } else {
            res.status(404).json({ message: `Aluno ${id} não encontrado` });
        }
    } catch (error) {
        console.error("Erro ao obter aluno:", error);
        res.status(500).json({ message: "Erro ao obter aluno" });
    }
};

const createAluno = async (req, res) => {
    const { nome_curso } = req.body;
    if (!nome_curso) {
        return res.status(400).json({ message: "O campo 'nome_curso' é obrigatório" });
    }
    try {
        const newAluno = await alunosModel.createAluno(nome_curso);
        res.status(201).json(newAluno);
    } catch (error) {
        console.error("Erro ao criar aluno:", error); 
        if (error.code === "23505") { 
            return res.status(409).json({ message: "Aluno já existe" });
        }
    res.status(500).json({ message: "Erro ao criar aluno" });
    } 
};

const updateAluno = async (req, res) => {
    const { id } = req.params;
    const { nome_curso } = req.body;
    if (!nome_curso) {
        return res.status(400).json({ message: "O campo 'nome_curso' é obrigatório" });
    }
    try {
        const updateAluno = await alunosModel.updateAluno(id, nome_curso);
        if (updateAluno) {
            res.status(200).json(updateAluno);
        } else {
            res.status(404).json({ message: `Aluno ${id} não encontrado` });
        }
    } catch (error) {
        console.error("Erro ao atualizar aluno $ {id}:", error);
        if (error.code === "23505") {
            return res.status(409).json({ message: "Aluno já existe" });
        }
        res.status(500).json({ message: "Erro ao atualizar aluno" });
    }
};

const deleteAluno = async (req, res) => {
    const { id } = req.params;
    try {
        const deleteAluno = await alunosModel.deleteAluno(id);
        if (deleteAluno > 0) {
            res.status(200).json({ message: `Aluno ${id} deletado com sucesso` });
        } else {
            res.status(404).json({ message: `Aluno ${id} não encontrado` });
        }
    } catch (error) {
        console.error("Erro ao deletar aluno $ {id}:", error);
        res.status(500).json({ message: "Erro ao deletar aluno" });
    }
};

module.exports = {
    getAllAlunos,
    getAlunosById,
    createAluno,
    updateAluno,
    deleteAluno,
};