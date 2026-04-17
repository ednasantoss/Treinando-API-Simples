let alunos = [];

document.addEventListener('DOMContentLoaded', () => {
    listarAlunos();
});

async function listarAlunos() {
    const response = await fetch('https://cadastro-alunos-api.onrender.com/alunos', {
        method: 'GET'
    });

    if (response.ok) {
        alunos = await response.json();
    }
    montaTabela();

}

async function montaTabela() {
    const tabelaAlunos = document.getElementById('tabela-alunos');

    tabelaAlunos.innerHTML = alunos.map(aluno => `
            <tr>
                <td>${aluno.id}</td>
                <td>${aluno.nome}</td>
                <td>${aluno.idade}</td>
                <td>${aluno.nota}</td>
            </tr>
        `).join('');
}

async function cadastrarAluno() {
    const nome = document.getElementById('nome').value;
    const idade = document.getElementById('idade').valueAsNumber;
    const nota = document.getElementById('nota').valueAsNumber;

    const aluno = {
        nome,
        idade,
        nota
    };

    let response = await fetch("https://cadastro-alunos-api.onrender.com/alunos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(aluno)
    });

    if (response.ok) {
        alert("Aluno cadastrado com sucesso!");
    }
    listarAlunos();
}


