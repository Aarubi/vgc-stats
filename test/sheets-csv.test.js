import assert from 'node:assert/strict';
import test from 'node:test';
import { parseTeamsCsv } from '../src/google/sheets-api.js';

const csv = '\uFEFF"Title"\r\n\r\n'
  + '"Team ID","Team Description","Pokepaste","EVs","Replica Code\n(Click text for image)","Pokemon Text for Copypasta","",""\r\n'
  + '"A1","Time, com ""aspas""","https://pokepast.es/example","Yes","ABC123","Incineroar","Rillaboom",""\r\n'
  + '"","Sem ID","","No","","Miraidon","",""\r\n';

test('lê CSV público preservando os campos e ignorando times incompletos', () => {
  assert.deepEqual(parseTeamsCsv(csv), [{
    id: 'A1',
    description: 'Time, com "aspas"',
    pokepaste: 'https://pokepast.es/example',
    hasEvs: 'Yes',
    rentalCode: 'ABC123',
    pokemon: ['Incineroar', 'Rillaboom']
  }]);
});

test('rejeita resposta sem o cabeçalho esperado', () => {
  assert.throws(() => parseTeamsCsv('<html>Login</html>'), /Team header not found/);
});
