require("dotenv").config();
const express = require("express");
const pool = require("./src/config/db");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json())

const alunosRoutes = require("./src/routes/alunosRoutes");
const cursosRoutes = require("./src/Routes/cursosRoutes");
const turmasRoutes = require("./src/Routes/turmasRoutes");

app.use("/alunos", alunosRoutes);
app.use("/cursos", cursosRoutes);
app.use("/turmas", turmasRoutes);

app.get("/", (req, res) => {
  res.send("Bem-vindo à API de Gerenciamento de Alunos, Cursos e Turmas!");
});

app.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
  console.log(` Acesse http://localhost:${port}/alunos`);
  console.log(` Acesse http://localhost:${port}/cursos`);
  console.log(` Acesse http://localhost:${port}/turmas`);
});

