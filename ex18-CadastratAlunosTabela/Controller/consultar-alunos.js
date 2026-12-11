var btnConsultar = document.querySelector("#btnConsultarAluno");

btnConsultar.addEventListener("click", function () {
    var tbody = document.querySelector("#tabela-notas");
    var listaAlunos = obterAlunos(); // Vem do model

    listaAlunos.forEach(function(aluno) {
        var linha = criarLinhaAluno(aluno); // Vem da View
        tbody.appendChild(linha);
    });
});