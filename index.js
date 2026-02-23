import express from 'express';

const host = '0.0.0.0';
const porta = 3000;
const server = express();

server.get('/', (requisicao, resposta) => {
    resposta.send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Reajuste Salarial</title>
        </head>
        <body>
            <h1>Reajuste Salarial</h1>
            <p>Informe os dados na URL conforme o exemplo:</p>
            <p>http://localhost:3000/ReajusteSalario?idade=30&sexo=M&salario_base=2000&anoContratacao=2015&matricula=12345</p>
        </body>
        </html>
    `);
});

server.get('/ReajusteSalario', (requisicao, resposta) => {

    const idade = parseInt(requisicao.query.idade);
    const sexo = requisicao.query.sexo;
    const salarioBase = parseFloat(requisicao.query.salario_base);
    const anoContratacao = parseInt(requisicao.query.anoContratacao);
    const matricula = parseInt(requisicao.query.matricula);

    if(isNaN(idade) || idade <= 16) 
    return resposta.send('<p>Dados inválidos: idade deve ser maior que 16.</p>');
    if(sexo !== 'M' && sexo !== 'F') 
    return resposta.send('<p>Dados inválidos: sexo deve ser M ou F.</p>');
    if(isNaN(salarioBase) || salarioBase <= 0)  
    return resposta.send('<p>Dados inválidos: salário base inválido.</p>');
    if(isNaN(anoContratacao) || anoContratacao <= 1960) 
    return resposta.send('<p>Dados inválidos: ano de contratação deve ser maior que 1960.</p>');
    if(isNaN(matricula) || matricula <= 0) 
    return resposta.send('<p>Dados inválidos: matrícula deve ser maior que zero.</p>');

    const anosNaEmpresa = 2026 - anoContratacao;
    let percentual = 0;
    let ajusteFixo = 0;

    if(idade <= 39 && sexo === 'M'){
        percentual = 0.10; ajusteFixo = anosNaEmpresa <= 10 ? -10 : 17;
    }
    else if(idade <= 39 && sexo === 'F'){
        percentual = 0.08; ajusteFixo = anosNaEmpresa <= 10 ? -11 : 16;
    }
    else if(idade <= 69 && sexo === 'M'){
        percentual = 0.08; ajusteFixo = anosNaEmpresa <= 10 ? -5  : 15;
    }
    else if(idade <= 69 && sexo === 'F'){
        percentual = 0.10; ajusteFixo = anosNaEmpresa <= 10 ? -7  : 14;
    }
    else if(idade <= 99 && sexo === 'M'){
        percentual = 0.15; ajusteFixo = anosNaEmpresa <= 10 ? -15 : 13;
    }
    else if(idade <= 99 && sexo === 'F'){
        percentual = 0.17; ajusteFixo = anosNaEmpresa <= 10 ? -17 : 12;
    }

    const novoSalario = salarioBase + (salarioBase * percentual) + ajusteFixo;

    resposta.send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Resultado</title>
        </head>
        <body>
            <h1>Dados do Funcionário</h1>
            <p>Matrícula: ${matricula}</p>
            <p>Idade: ${idade}</p>
            <p>Sexo: ${sexo}</p>
            <p>Ano de contratação: ${anoContratacao}</p>
            <p>Salário base: R$ ${salarioBase.toFixed(2)}</p>
            <h2>Novo salário: R$ ${novoSalario.toFixed(2)}</h2>
        </body>
        </html>
    `);
});

server.listen(porta, host, () => {
    console.log(`Servidor escutando em http://${host}:${porta}`);
});