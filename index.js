const express = require('express')

const app = express()

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Sistema de cadastro de alunos')
})

const logMiddleware = require('./middlewares/logMiddleware');
app.use(logMiddleware);

const alunoRoutes = require('./src/routes/alunoRoutes.js');
app.use('/alunos', alunoRoutes);

app.listen(3000, () => {
    console.log('Servidor iniciado na porta 3000')
})