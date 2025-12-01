//Mini crud para usuarios
const fs = require('fs');// este modulo sirve para manejar archivos
const path = require('path');// este modulo sirve para manejar rutas de archivos

const filePath = path.resolve("../data/users.json");

//leer usuarios
const readUsers = () => {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
}

//escribir usuarios
const writeUsers = (users) => {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
}


const register = (req, res) => {

}

const login = (req, res) => {

}

module.exports = {
    register,
    login
}