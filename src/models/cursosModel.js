const pool = require("../config/db");

const getAllCursos = async () => {
    const result = await pool.query("SELECT * FROM cursos ORDER BY id_curso");
    return result.rows;
};

const getCursoById = async (id) => {
    const result = await pool.query("SELECT * FROM cursos WHERE id_curso = $1", [id]);
    return result.rows[0];
};

const createCurso = async (curso) => {
    const result = await pool.query(
        "INSERT INTO cursos (nome_curso) VALUES ($1) RETURNING *",
        [curso ]  );
    return result.rows[0];
};

const updateCurso = async (id, curso) => {
    const result = await pool.query(
        "UPDATE cursos SET nome_curso = $1 WHERE id_curso = $2 RETURNING *",
        [curso, id]
    );
    return result.rows[0];
};

const deleteCurso = async (id) => {
    const result = await pool.query("DELETE FROM cursos WHERE id_curso = $1 RETURNING *", [id]);
    return result.rows[0];
};

module.exports = {
    getAllCursos,
    getCursoById,
    createCurso,
    updateCurso,
    deleteCurso,
};