const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let peliculas = [
    { id: 1, titulo: "Inception", vista: true },
    { id: 2, titulo: "The Matrix", vista: false }
];
let proximoId = 3;


app.get('/peliculas', (req, res) => {

    res.status(200).json(peliculas);
});


app.post('/peliculas', (req, res) => {
    const { titulo } = req.body;

    if (!titulo) {
        return res.status(400).json({ error: "El campo 'titulo' es obligatorio." });
    }

    const nuevaPelicula = {
        id: proximoId++,
        titulo: titulo,
        vista: false
    };

    peliculas.push(nuevaPelicula);
    res.status(201).json(nuevaPelicula);
});

app.patch('/peliculas/:id', (req, res) => {
    const idStr = req.params.id;
    const id = parseInt(idStr);
    const { vista } = req.body;

    const pelicula = peliculas.find(p => p.id === id);

    if (!pelicula) {
        return res.status(404).json({ error: "Película no encontrada." });
    }

    if (vista === undefined || typeof vista !== 'boolean') {
        return res.status(400).json({ error: "Debe enviar el campo booleano 'vista' en el cuerpo." });
    }

    pelicula.vista = vista;
    res.status(200).json(pelicula);
});

app.delete('/peliculas/:id', (req, res) => {
    const idStr = req.params.id;
    const id = parseInt(idStr);
    const index = peliculas.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(204).send();
    }

    peliculas.splice(index, 1);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Servidor de Películas corriendo en: http://localhost:${PORT}`);
    console.log(`Endpoints disponibles:`);
    console.log(`  - GET   /peliculas`);
    console.log(`  - POST  /peliculas`);
    console.log(`  - PATCH /peliculas/:id`);
    console.log(`  - DELETE /peliculas/:id`);
});