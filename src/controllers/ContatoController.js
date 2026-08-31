const contatoService = require('../services/ContatoService');

async function enviar(req, res) {

  console.log('--- NOVA REQUISIÇÃO RECEBIDA ---');
  console.log('Content-Type que chegou:', req.headers['content-type']);
  console.log('O que tem no body:', req.body);

  try {
    
    const { nome, email, mensagem } = req.body || {};
    
    if (!nome || !email) {
      console.log(' Rejeitado: Faltou nome ou e-mail na extração.');
      return res.status(400).send('Nome e e-mail são obrigatórios. O servidor não conseguiu ler os dados.');
    }

    await contatoService.processarContato({ nome, email, mensagem });

    console.log(' Dados processados com sucesso!');
    return res.redirect('/?sucesso=true#contato');

    } catch (erro) {
    console.error(' Erro no processamento:', erro);
    return res.status(500).send('Erro interno do servidor.');
  }
}

module.exports = { enviar };