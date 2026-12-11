// Funcão para cadastrar alunos pelo formulário
function cadastrarAluno(){

    // Variável para área de adição do conteúdo (no tBody)
    let area = document.getElementById("tabela-notas");

    // Variaveis para cada campo do formulário
    const nome = document.getElementById("nome").value;
    // Também converte as notas para número antes de validar
    const trabalho = parseFloat(document.getElementById("trabalho").value.replace(",", "."));
    const prova = parseFloat(document.getElementById("prova").value.replace(",", "."));

    // Valida antes de continuar
    if (!validarCampos(nome, trabalho, prova)) {
        return; // Para a execução aqui se houver erro
    }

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
    td5.innerHTML = '<button id="btn-exc" class="botao3" onclick="excluirLinha(this)">Excluir</button>';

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