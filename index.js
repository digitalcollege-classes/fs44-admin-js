const express = require('express');
const usuarioController = require('./controller/usuarioController')
const {connectionData} = require('./database');

const app = express();
app.use(express.json());

app.use(usuarioController);

// adminjs (que vai gerar o front)
// adminjs/express (que vai permitir usar com express)
// adminjs/sql (que vai a fazer a ponte com o banco)

Promise.all([
    import('adminjs'),
    import('@adminjs/sql'),
    import('@adminjs/express')
]).then( async ([{default: AdminJS}, AdminDB, AdminExpress]) => {
    const { Adapter, Database, Resource } = AdminDB;

    AdminJS.registerAdapter({
        Database,
        Resource
    });

    //configurando a conexão entre o AdminJS e a nossa base (com a nossa conexao)
    const db = await new Adapter('mysql2', connectionData).init();

    //mapear quais recursos/tabelas do banco serão gerados os cruds
    const admin = new AdminJS({
        resources: [
            {
                resource: db.table('tb_usuarios'),
                options: {} // definir alguma action a nao ser feita
            },
            {
                resource: db.table('tb_produtos'),
                options: {} // definir alguma action a nao ser feita
            }
        ]
    });

    admin.watch();

    const router = AdminExpress.buildRouter(admin);
    app.use(admin.options.rootPath, router);
});



app.listen(8000, () => {
    console.log('API em http://localhost:8000');
});