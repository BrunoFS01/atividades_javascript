function validarCampos(nome, trabalho, prova) {
    // Verifica se o nome está vazio ou só com espaços.
    if (nome.trim() === "") {
        alert("Por favor, preencha o nome do aluno.");
        return false;
    }

    // Verifica se as notas estão vazias ou não são números válidos
    if (isNaN(trabalho) || isNaN(prova)) {
        alert("Por favor, preencha as notas de trabalho e prova com números válidos.");
        return false;
    }

    // Limita as notas entre 0 e 10
    if (trabalho < 0 || trabalho > 10) {
        alert("A nota do trabalho deve estar entre 0 e 10.");
        return false;
    }
    if (prova < 0 || prova > 10) {
        alert("A nota da prova deve estar entre 0 e 10.");
        return false;
    }

    // Se passou por todas as verificações, está válido
    return true;
}