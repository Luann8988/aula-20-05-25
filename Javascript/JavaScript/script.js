let msg = document.getElementById("messagem");

document.getElementById("form").addEventListener('submit', (event) => {
    event.preventDefault();
    let nome = document.getElementById("nome").value;
    let disciplina = document.getElementById("disciplina").value;
    if (!validarNome(nome)) {
        msg.innerHTML = 'Por favor, preencha o campo nome corretamente.';
        return;
    }
    
    const resultado = calcularMedia();
    if (resultado >= 7) {

        msg.innerHTML = 'Parabéns! Voce foi aproovado na disciplina';

    } else {
        msg.innerHTML = 'Infelizmente voce foi reprovado na disciplina ';
    }
});

const calcularMedia = () => {
    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);
    const somaNotas = parseInt(nota1) + parseInt(nota2);
    const media = somaNotas / 2;
    return media;
}

const validarNome = (nome) => {
    // se undefined ou se preenchido com espaços == 0
    if (nome === undefined || nome.trim().length ===
    0)
    {

        return false;

    }
    return true;
};