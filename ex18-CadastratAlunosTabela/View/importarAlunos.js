// Funcão para cadastrar alunos
function criarLinhaAluno(aluno){

    // Variável para área de adição do conteúdo (no tBody)
    let area = document.getElementById("tabela-notas");

    // Criar Container
    let tr = document.createElement("tr");

    // Criar conteudo
    let td1 = document.createElement("td");
    td1.innerText = aluno.nome;

    let td2 = document.createElement("td");
    td2.innerText = aluno.trabalho;

    let td3 = document.createElement("td");
    td3.innerText = aluno.prova;

    let td4 = document.createElement("td");
    td4.innerText = calcularMedia(parseFloat(aluno.trabalho), parseFloat(aluno.prova));

    let td5 = document.createElement("td");
    td5.innerHTML = '<button id="btn-exc" class="botao3" onclick="excluirLinha(this)">Excluir</button>';

    // Adicionar na tr
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);
    tr.appendChild(td5);

    //Reseta os campos do formulário
    form.reset()

    return tr;
}