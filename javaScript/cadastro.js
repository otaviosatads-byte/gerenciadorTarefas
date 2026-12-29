
// É a função que vai acompanhar o onclik do nosso html

async function cumunicarApi(usuario) {
    let dadosUsuario = await fetch("http://localhost:5343/TaskFlow2214", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    })
}
// vai verificar se o emial realmemte e um gmail ele verifica o final do emial
// com uma contagem de @ e quado a variavel chega no  valor 1 ele esta no ultimo @ 
// que é o que começara avalidação do emial.
function validarEmail(email) {
    let verificador = true;
    let modelo = "gmail.com";
    let quantidade = 0;
    let i, j;
    
    for (i = 0; i < email.value.length; i += 1) {
        if (email.value[i] == '@') {
            quantidade += 1;
        }
    }

    for (i = 0; i < email.value.length; i += 1) {
        if (quantidade == 1 && email.value[i] == '@') {
            i += 1;
            for (j = 0; j < modelo.length; j += 1) {
                if (email.value[i] != modelo[j]) {
                    verificador = false;
                }
                i += 1;
            }
            i -= j + 1;
        }
        else if (quantidade != 1 && email.value[i] == '@') {
            quantidade -= 1;
        }
    }

    return verificador;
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
    let verificador;

    if (nome.value != "" && email.value != "") {
        verificador = validarEmail(email);
        if (verificador == true) {
            if (senha.value == confirmarSenha.value) {
                if (senha.value.length >= 6) {
                    let usuario = {
                        nome: nome.value,
                        email: email.value,
                        senha: senha.value,
                    };
                    cumunicarApi(usuario);
                    cor = "#90ee90";
                    recado.innerHTML = "Se voce se cadastrou voce é legal";
                    recado.style.color = cor;
                    window.location.href = "index_login.html"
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
        }
        else{
            recado.innerHTML = "Email invalido pelo site!"
            recado.style.color = cor;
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
