const express = require('express');
const alunos = require('./data/alunos');

const app = express();
const PORT = 3000;


app.use(express.json());


app.get('/', (req, res) => {
    res.json({
        mensagem: "API de Alunos - Médias em Matemática",
        rotas_disponiveis: {
            todos_alunos: "/alunos",
            aluno_por_id: "/alunos/:id",
            aluno_por_nome: "/alunos/nome/:nome",
            alunos_aprovados: "/alunos/aprovados",
            alunos_reprovados: "/alunos/reprovados"
        }
    });
});


app.get('/alunos', (req, res) => {
    res.json({
        quantidade: alunos.length,
        alunos: alunos
    });
});


app.get('/alunos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const aluno = alunos.find(a => a.id === id);
    
    if (aluno) {
        res.json(aluno);
    } else {
        res.status(404).json({ 
            erro: "Aluno não encontrado",
            mensagem: `Não existe aluno com ID ${id}`
        });
    }
});


app.get('/alunos/nome/:nome', (req, res) => {
    const nomeBusca = req.params.nome.toLowerCase();
    const alunosEncontrados = alunos.filter(a => 
        a.nome.toLowerCase().includes(nomeBusca)
    );
    
    if (alunosEncontrados.length > 0) {
        res.json({
            quantidade: alunosEncontrados.length,
            alunos: alunosEncontrados
        });
    } else {
        res.status(404).json({ 
            erro: "Nenhum aluno encontrado",
            mensagem: `Não foram encontrados alunos com "${req.params.nome}" no nome`
        });
    }
});


app.get('/alunos/aprovados', (req, res) => {
    const aprovados = alunos.filter(a => a.media >= 7);
    
    res.json({
        quantidade: aprovados.length,
        alunos: aprovados
    });
});

app.get('/alunos/reprovados', (req, res) => {
    const reprovados = alunos.filter(a => a.media < 7);
    
    res.json({
        quantidade: reprovados.length,
        alunos: reprovados
    });
});


app.get('/alunos/media/turma', (req, res) => {
    const somaMedias = alunos.reduce((total, aluno) => total + aluno.media, 0);
    const mediaTurma = somaMedias / alunos.length;
    
    res.json({
        media_turma: mediaTurma.toFixed(2),
        total_alunos: alunos.length,
        soma_medias: somaMedias.toFixed(2)
    });
});


app.use((req, res) => {
    res.status(404).json({
        erro: "Rota não encontrada",
        mensagem: `A rota ${req.url} não existe nesta API`
    });
});


app.listen(PORT, () => {
    console.log(`✅ Servidor rodando na porta ${PORT}`);
    console.log(`🌐 Acesse: http://localhost:${PORT}`);
});