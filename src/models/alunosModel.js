const pool =require("../config/db");

const getAllAlunos = async () => {
    const result = await pool.query("SELECT * FROM alunos");
    return result.rows;
};

const getAlunoById = async (id) => {
    const result = await pool.query("SELECT * FROM alunos WHERE id = $1", [id]);
    return result.rows[0];
};

const createAluno = async (aluno) => {
    const result = await pool.query(
        "INSERT INTO alunos (nome_aluno, id_curso) VALUES ($1, $2) RETURNING *",
        [aluno.nome_aluno, aluno.id_curso]
    );
    return result.rows[0];
};

const updateAluno = async (id, aluno) => {
    const result = await pool.query(
        "UPDATE alunos SET nome_aluno = $1, id_curso = $2 WHERE id = $3 RETURNING *",
        [aluno.nome_aluno, aluno.id_curso, id]
    );
    return result.rows[0];
};

const deleteAluno = async (id) => {
    const result = await pool.query("DELETE FROM alunos WHERE id = $1 RETURNING *", [id]);
    return result.rows[0];
};

module.exports = {
    getAllAlunos,
    getAlunoById,
    createAluno,
    updateAluno,
    deleteAluno,
};