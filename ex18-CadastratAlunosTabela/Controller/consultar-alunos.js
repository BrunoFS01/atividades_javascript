var btnConsultar = document.querySelector("#btnConsultarAluno");

btnConsultar.addEventListener("cluck", function () {

    var tbody = document.querySelector("#btnConsultarAluno tbody");
    tbody.innerHTML = "";

    var listaAlunos = obterAlunos(); // Vem do model

    listaAlunos.forEach(function(aluno) {
        var linha = criarLinhaAluno(aluno); // Vem da View
        tbody.appendChild(linha);
    });
});