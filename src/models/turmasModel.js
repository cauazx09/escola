const  pool = require("../config/db");

const getTurmasAll = async () => {
    const result = await pool.query("SELECT * FROM turmas ORDER BY id_turma");
    return result.rows;
};

const getTurmaById = async (id) => {
    const result = await pool.query("SELECT * FROM turmas WHERE id_turma = $1", [id]);
    return result.rows[0];
};

const createTurma = async (turma) => {
    const result = await pool.query(
        "INSERT INTO turmas (ano_letivo, periodo, id_curso) VALUES ($1, $2, $3) RETURNING *",
        [turma.ano_letivo, turma.periodo, turma.id_curso]
    );
    return result.rows[0];
};

const updateTurma = async (id, turma) => {
    const result = await pool.query(
        "UPDATE turmas SET ano_letivo = $1, periodo = $2, id_curso = $3 WHERE id_turma = $4 RETURNING *",
        [turma.ano_letivo, turma.periodo, turma.id_curso, id]
    );
    return result.rows[0];
};

const deleteTurma = async (id) => {
    const result = await pool.query("DELETE FROM turmas WHERE id_turma = $1 RETURNING *", [id]);
    return result.rows[0];
};

module.exports = {
    getTurmasAll,
    getTurmaById,
    createTurma,
    updateTurma,
    deleteTurma,
};
