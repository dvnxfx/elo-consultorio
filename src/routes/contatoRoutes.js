const express = require('express');
const router = express.Router();
const contatoController = require('../controllers/ContatoController');


router.post('/', contatoController.enviar);


module.exports = router;