const router = require('express').Router();

const database = require('./../database');

router.post("/usuarios", async (req, res) => {
    const { nome, email } = req.body;
    const [result] = await database.executar(
      `INSERT INTO tb_usuarios (nome, email) VALUES ('${nome}', '${email}')`,
    );

    const rows = await database.executar(`SELECT * FROM tb_usuarios WHERE id = ${result.insertId}`);

    res.json(rows[0]);
  });
  
  // Listar usuários
  router.get("/usuarios", async (req, res) => {
    const rows = await database.executar("SELECT * FROM tb_usuarios");

    res.json(rows);
  });
  
  // Buscar usuário por ID
  router.get("/usuarios/:id", async (req, res) => {
    const { id } = req.params;
    const [rows] = await database.executar(`SELECT * FROM tb_usuarios WHERE id = ${id}`);
    if (rows.length === 0) return res.status(404).json({ error: "Usuário não encontrado" });
    res.json(rows[0]);
  });
  
  // Atualizar usuário
  router.put("/usuarios/:id", async (req, res) => {
    const { id } = req.params;
    const { nome, email, senha } = req.body;
    await database.executar(
      `UPDATE tb_usuarios SET nome = '${nome}', email = '${email}', senha = '${senha}' WHERE id =${id}`,
    );
    const [rows] = await database.executar(`SELECT * FROM tb_usuarios WHERE id = ${id}`);
    res.json(rows[0]);
  });
  
  // Deletar usuário
  router.delete("/usuarios/:id", async (req, res) => {
    const { id } = req.params;
    await database.executar(`DELETE FROM tb_usuarios WHERE id = ${id}`);
    res.json({ message: "Usuário removido" });
  });

  module.exports = router;