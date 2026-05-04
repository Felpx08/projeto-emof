const express = require('express');
const authMiddleware = require('../middlewares/auth');
const { criarOrdem, listarOrdens, atualizarStatus } = require('../controllers/ordemController');

const router = express.Router();

router.post('/', authMiddleware, criarOrdem);
router.get('/', authMiddleware, listarOrdens);
router.put('/:id', authMiddleware, atualizarStatus);

module.exports = router;