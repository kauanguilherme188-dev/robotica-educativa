// CRIAL MODEL CRIANCAS PEQUENAS
const modal = document.getElementById('modalCadastro');
const fechar = document.querySelector('.fechar-modal');
const titulo = document.getElementById('modalTitulo');
const planoTexto = document.getElementById('planoSelecionado');
const planoValor = document.getElementById('planoValor');
const form = document.getElementById('formCadastro');
const senha = document.getElementById('senha');
const confirmarSenha = document.getElementById('confirmarSenha');
const msgErro = document.getElementById('msgErro');

// Abrir modal pelos botões
document.querySelectorAll('.btn-plano').forEach(botao => {
    botao.addEventListener('click', () => {
        titulo.textContent = botao.dataset.titulo;
        planoTexto.textContent = `Plano selecionado: R$ ${botao.dataset.plano}/mês`;
        planoValor.value = botao.dataset.plano;

        msgErro.style.display = 'none';
        senha.classList.remove('erro', 'sucesso');
        confirmarSenha.classList.remove('erro', 'sucesso');

        modal.style.display = 'flex';
    });
});

// Fechar modal


fechar.addEventListener('click', () => {
    modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Validação do formulário
form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (senha.value.length < 6) {
        mostrarErro('A senha deve ter no mínimo 6 caracteres');
        return;
    }

    if (senha.value !== confirmarSenha.value) {
        mostrarErro('As senhas não coincidem');
        return;
    }

    // Sucesso
    senha.classList.add('sucesso');
    confirmarSenha.classList.add('sucesso');
    msgErro.style.display = 'none';

    alert("Cadastro realizado com sucesso!\n\n" +
        "Este site foi desenvolvido exclusivamente para fins de estudo e demonstração. " +
        "Nenhuma informação é armazenada." + "Obrigado por participar" + ", sua interação contribui para o processo de aprendizagem.");
    modal.style.display = 'none';
    form.reset();
});

function mostrarErro(mensagem) {
    msgErro.textContent = mensagem;
    msgErro.style.display = 'block';

    senha.classList.add('erro');
    confirmarSenha.classList.add('erro');
}

