const db = require('../config/db');

const criarOrdem = (req, res) => {
  const { cliente, produto, quantidade, prazo } = req.body;

  if (!cliente || !produto || !quantidade || !prazo) {
    return res.status(400).json({ message: 'Todos os campos são obrigatórios' });
  }

  const sql = `INSERT INTO ordens (cliente, produto, quantidade, prazo) VALUES (?, ?, ?, ?)`;
  
  db.run(sql, [cliente, produto, quantidade, prazo], function(err) {
    if (err) return res.status(500).json({ message: 'Erro ao criar ordem' });
    res.status(201).json({ 
      id: this.lastID, 
      message: 'Ordem criada com sucesso!' 
    });
  });
};

const listarOrdens = (req, res) => {
  const { status } = req.query;
  let sql = 'SELECT * FROM ordens ORDER BY created_at DESC';
  const params = [];

  if (status) {
    sql = 'SELECT * FROM ordens WHERE status = ? ORDER BY created_at DESC';
    params.push(status);
  }

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ message: 'Erro ao listar ordens' });
    res.json(rows);
  });
};

const atualizarStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['Aguardando Produção', 'Em Produção', 'Finalizado'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Status inválido' });
  }

  db.run('UPDATE ordens SET status = ? WHERE id = ?', [status, id], function(err) {
    if (err) return res.status(500).json({ message: 'Erro ao atualizar' });
    if (this.changes === 0) return res.status(404).json({ message: 'Ordem não encontrada' });
    res.json({ message: 'Status atualizado com sucesso' });
  });
};

module.exports = { criarOrdem, listarOrdens, atualizarStatus };