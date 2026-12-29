async function ProcurarUsuario(email, senha){
    let email, senha = await fetch("http://localhost:5343/TaskFlow2214", {
        method: "GET",

        header:{
            "Content-Type": "application/json"
        },
            body: JSON.stringify(usuario)
    })
}



function logar(){
    let email = document.querySelector('#email'); 
    let senha = document.querySelector('#senha');
    



}