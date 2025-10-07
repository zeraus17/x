// Importar Express
const express = require('express');

// Crear una aplicación Express
const app = express();

// Middleware para analizar cuerpos JSON
app.use(express.json());

// Establecer puerto y verificar token
const puerto = process.env.PUERTO || 3000;
const verificarToken = process.env.VERIFICAR_TOKEN;

// Ruta para solicitudes GET
app.get('/', (req, res) => {
    const { 'hub.mode': mode, 'hub.challenge': challenge, 'hub.verify_token': token } = req.query;

    if (mode === 'subscribe' && token === verificarToken) {
        console.log('WEBHOOK VERIFICADO');
        res.status(200).send(challenge);
    } else {
        res.status(403).end();
    }
});

// Ruta para solicitudes POST
app.post('/', (req, res) => {
    const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
    console.log(`\n\nWebhook recibió ${timestamp}\n`);
    console.log(JSON.stringify(req.body, null, 2));
    res.status(200).end();
});

// Iniciar el servidor
app.listen(puerto, () => {
    console.log(`\nEscuchando en el puerto ${puerto}\n`);
});
