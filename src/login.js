// 1) Vetor com usuários com as seguintes propriedades: id, nome, email, senha e expirado.

const usuarios = [
    {
        id: 1, 
        nome: 'Wedney Silva', 
        email: 'wedney@email.com', 
        senha: 'senhaCerta123', 
        expirado: false
    },
    {
        id: 2, 
        nome: 'Nayra Braga', 
        email: 'braganayra@email.com', 
        senha: 'minhasenha456', 
        expirado: true
    },
    {
        id: 3, 
        nome: 'Juliana Malveira', 
        email: 'jumalveira@email.com', 
        senha: '7chaves', 
        expirado: false
    }
];

// 2) Função para realizar login.

export function fazerLogin(email, senha) {
    if (!email || !senha) {
        throw new Error('O e-mail e a senha precisam ser informados.');
    }

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email == email) {
            
            // Se o email bater, verifica a senha
            if (usuarios[i].senha != senha) {
                return 'Credenciais incorretas';
            }

            //Verifica se a conta está expirada
            if (usuarios[i].expirado == true) {
            return 'Renove suas credenciais';
            }

            // Se passou, sucesso
            return 'Login realizado com sucesso';
        }
    }
    // Se não encontrar o email
    return 'Credenciais incorretas';
}