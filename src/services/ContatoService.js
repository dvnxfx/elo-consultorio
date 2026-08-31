const {google } = require('googleapis');
const path = require('path');
const Contato = require ('../models/ContatoModel');


async function processarContato(dados) {

  await Contato.create(dados);

  const caminhoCredenciais = path.join(__dirname, '../../google-credentials.json');

  const auth = new google.auth.GoogleAuth({
    keyFile: caminhoCredenciais,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
      
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client}); 

  const spreadsheetId = '1e14qcDDxptK6UNTR8EVc_Cw0WcJFGtv05YyxfL6wYLY';

   await sheets.spreadsheets.values.append({
     spreadsheetId,
     range: 'Página1!A:C',
     valueInputOption: 'USER_ENTERED',
     requestBody: {
       values: [
         [dados.nome, dados.email, dados.mensagem]
       ],
     },
   });
  }

module.exports = { processarContato };
