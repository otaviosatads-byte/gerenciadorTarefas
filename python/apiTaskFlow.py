from flask import Flask, jsonify, request
from flask_cors import CORS

import banco

app = Flask(__name__)
CORS(app)


@app.route("/TaskFlow2214", methods = ["POST"])
def criarUsuario():
    usuario = request.get_json()
    nome = usuario["nome"]
    email = usuario["email"]
    senha = usuario["senha"]
    
    banco.inserirUsuario(nome, email, senha)
    
    return jsonify({
    "mensagem": "Cadastro recebido!"
    }) 
app.run(port = 5343, host = 'localhost', debug = True)

@app.route("/TaskFlow2214", methods = ["GET"])
def procurarUsuario():
    usuario = request.get_json()
    email = usuario["email"]
    senha = usuario["senha"]
# terminar função de ver se o usuario existe no banco de dado de usuario