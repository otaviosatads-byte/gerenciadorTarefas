
// É a função que vai acompanhar o onclik do nosso html

async function cumunicarApi(usuario) {
    let dadosUsuario = await fetch("http://localhost:5343/TaskFlow2214", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    })
    let resposta = await dadosUsuario.json();
    return resposta;
}


function fazerCadastro(cor) {
    // Esta pegarndo os valores de html e colocando dentro da variavel
    // o document ele se refere ao documento em html em questão 
    // enquento o querySelector ele paga o elemento do html que foi pedido 
    // no caso do nome, email, senha, e confirmarSenha sao dos ids do html
    // mesma coisa com o recado mas com a diferença que no html não é um id mas sim um clase

    let recado = document.querySelector(".recado");

    let nome = document.querySelector("#novoNome");
    let email = document.querySelector("#novoEmail");
    let senha = document.querySelector("#novaSenha");
    let confirmarSenha = document.querySelector("#confimarSenha");
    // Essa parte acompanha uma logica de programação basica

    if (nome.value != "" && email.value != "") {
        if (senha.value == confirmarSenha.value) {
            if (senha.value.length >= 6) {
                let usuario = {
                    nome: nome.value,
                    email: email.value,
                    senha: senha.value,
                };
                cumunicarApi(usuario);
                cor = "#90ee90";
                recado.innerHTML = "Se voce se cadastrou voce é YAG";
                recado.style.color = cor;
                window.location.href = "indexLogin.html"
            }
            else {
                recado.innerHTML = "Senha muito curta";
                recado.style.color = cor;
}
        }
        // mais logica de programação 
        else {
            recado.innerHTML = "Senha não confirmada!"
            recado.style.color = cor
        }
    } else if (nome.value == "" || email.value == "") {

        if (nome.value == "") {
            recado.innerHTML = "Nome indefinido!";
            recado.style.color = cor

        }

        else if (email.value == "") {
            recado.innerHTML = "Email indefinido!";
            recado.style.color = cor
        }
    }
    else {
        recado.innerHTML = "Cadastro invalido!";
        recado.style.color = cor

    }
}
