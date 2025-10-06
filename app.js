// Primero instalar desde el terminal:  npm i express

// Utilizar el módulo instalado antes
const express = require('express')
const path = require('node:path')

// Instancia del servidor
const app = express()

// Definir puerto del servidor
const PORT = process.argv[2] || 8888

// Indicamos la ruta de los recursos estáticos (imágenes, css, javascript)
app.use(express.static(path.join(__dirname, "static")))

// La ruta raíz (inicial)
app.get("/", (request, response) => {
    response.send("<h1>Hoy es 6 de octubre</h1>")
})

// Hemos añadido una ruta "/api"
app.get("/api", (req, res) => {
    res.json({"curso": "Node", "tema": "Express"})
})

// Hemos añadido una ruta "/api2"
app.get("/api2", (req, res) => {
    res.json({"curso": "MySQL", "tema": "CRUD"})
})

// Mostrar el error para las rutas inexistentes en nuestro servidor
// Debe ir después de las rutas
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "static", "404.html"))
})

// Poner la aplicación en escucha en el puerto definido antes
app.listen(PORT, () => {
    console.log(`Conexión establecida en http://localhost:${PORT}`);
})

