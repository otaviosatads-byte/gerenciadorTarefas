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

