import assert from 'assert';
import { fazerLogin } from '../src/login.js';

describe('Suíte: Validação de Login', () => {

  it('1. Realiza login com sucesso', () => {
    const resultado = fazerLogin('wedney@email.com', 'senhaCerta123');
    assert.strictEqual(resultado, 'Login realizado com sucesso');
  });

  it('2. Aviso de credencial expirada', () => {
    const resultado = fazerLogin('braganayra@email.com', 'minhasenha456');
    assert.strictEqual(resultado, 'Renove suas credenciais');
  });

  it('3. Valida O login de usuário não encontrado', () => {
    const resultado = fazerLogin('pcdaxuxa@email.com', 'senhaCerta123');
    assert.strictEqual(resultado, 'Credenciais incorretas');
  });

  it('4. Valida login com senha incorreta para usuário existente', () => {
    const resultado = fazerLogin('jumalveira@email.com', 'segredoa7chaves');
    assert.strictEqual(resultado, 'Credenciais incorretas');
  });

});