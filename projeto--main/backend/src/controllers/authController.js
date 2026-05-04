const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const login = (req, res) => {
  const { email, password } = req.body;

  if (!process.env.JWT_SECRET) {
    console.error("❌ JWT_SECRET não encontrado no .env");
    return res.status(500).json({ 
      message: "Erro no servidor: JWT_SECRET não configurado. Verifique o arquivo .env" 
    });
  }

  if (!email || !password) {
    return res.status(400).json({ message: 'Email e senha são obrigatórios' });
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Erro interno no servidor' });
    }
    if (!user) return res.status(401).json({ message: 'Credenciais inválidas' });

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Credenciais inválidas' });

    try {
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '8h' }
      );

      res.json({ 
        token, 
        role: user.role, 
        email: user.email,
        message: 'Login realizado com sucesso' 
      });
    } catch (signError) {
      console.error("Erro ao gerar token:", signError);
      res.status(500).json({ message: 'Erro ao gerar token de acesso' });
    }
  });
};

module.exports = { login };