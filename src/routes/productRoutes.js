const express = require("express");

const router = express.Router();

// Ruta que me alista todos los productos
router.get("/", (req, res) => {
    res.send("Lista de todos los libros de nuestro catálogo");
});

// RUta que me alista un producto
router.get("/libro", (req, res) => {
    res.send("Danza de dragones - canciones de hielo y fuego");
})

router.post("/newbook", (req, res) => {
    const {title,price} = req.body;
    
    res.send("El nuevo libro se llama: ${title} || su valor es de ${price}");
})

module.exports = router;