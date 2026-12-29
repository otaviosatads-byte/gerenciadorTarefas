import mysql.connector

meubd = mysql.connector.connect(
    host = 'localhost',
    user= 'root',
    password = '',
    database = 'servidortaskflow'
)

cursor = meubd.cursor()

def inserirUsuario(nome, email, senha):
    comandoCriar = "insert into usuario(nome, email, senha) values (%s, %s, %s)"
    valores = (nome, email, senha)
    cursor.execute(comandoCriar, valores)
    
    meubd.commit()

def procurarUsuario(email, senha):
    comandoProcurar = "select * from usuario where email = %s and senha = %s;" 
    valores = (email, senha)
    cursor.execute(comandoProcurar, valores)
    
    usuario = cursor.fetchone()
    
    if usuario == None:
        recado = " não foi possivel enctrar usuario";
        return recado, False
    
    else:
        return usuario, True
    
    
