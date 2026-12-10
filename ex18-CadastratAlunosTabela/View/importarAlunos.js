// Funcão para cadastrar alunos
function criarLinhaAluno(){

    // Variável para área de adição do conteúdo (no tBody)
    let area = document.getElementById("tabela-notas");

    // Variaveis para cada campo do formulário
    const nome = document.getElementById("nome").value;
    const trabalho = document.getElementById("trabalho").value;
    const prova = document.getElementById("prova").value;

    // Criar Container
    let tr = document.createElement("tr");

    // Criar conteudo
    let td1 = document.createElement("td");
    td1.innerText = nome;

    let td2 = document.createElement("td");
    td2.innerText = trabalho;

    let td3 = document.createElement("td");
    td3.innerText = prova;

    let td4 = document.createElement("td");
    td4.innerText = calcularMedia(parseFloat(trabalho), parseFloat(prova));

    let td5 = document.createElement("td");
    td5.innerHTML = '<button id="btn-exc" onclick="excluirLinha(this)">Excluir</button>';

    // Adicionar na tr
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);
    tr.appendChild(td5);

    // Inserindo na Página
    area.appendChild(tr);

    //Reseta os campos do formulário
    form.reset()
}