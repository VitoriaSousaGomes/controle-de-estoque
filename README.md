# Controle de Estoque

Aplicação web para cadastro e gerenciamento de produtos, acompanhamento dos níveis de estoque e controle de entradas e saídas.

## Prévia do projeto

![Prévia do Controle de Estoque](img/preview.png)

## Funcionalidades

- Cadastro de produtos com nome, categoria, quantidade, preço unitário e estoque mínimo.
- Edição e exclusão de produtos.
- Pesquisa de produtos pelo nome.
- Filtro por categoria.
- Registro de entrada de estoque.
- Registro de saída de estoque.
- Validação para impedir saídas superiores à quantidade disponível.
- Painel com indicadores:
- Total de produtos cadastrados.
- Total de unidades em estoque.
- Valor total estimado do estoque.
- Quantidade de produtos com estoque baixo.
- Atualização automática das informações.
- Armazenamento dos dados no LocalStorage.
- Interface responsiva para diferentes tamanhos de tela.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- LocalStorage

## Como executar

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto.
3. Abra o arquivo `index.html` no navegador.

Não é necessário configurar banco de dados ou servidor, pois os dados são armazenados localmente no navegador utilizando LocalStorage.

## Aprendizados

Durante o desenvolvimento deste projeto, foram praticados conceitos de:

- Manipulação do DOM.
- Criação dinâmica de elementos HTML.
- Eventos e validação de formulários.
- Manipulação de arrays e objetos.
- Métodos `forEach()`, `find()` e `filter()`.
- Atualização de dados em arrays.
- Formatação de valores monetários com `Intl.NumberFormat`.
- Persistência de dados com `localStorage`.
- Conversão de dados com `JSON.stringify()` e `JSON.parse()`.
- CSS Grid e responsividade.

## Objetivo

Este projeto faz parte do desafio **30 dias, 30 projetos**, com o objetivo de praticar e desenvolver habilidades em HTML, CSS e JavaScript por meio da construção de aplicações funcionais.

