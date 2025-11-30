// addArtigos.js
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('artigos.db');

// Lista de artigos
const artigos = [
    {
        titulo: "The Hacker News - Últimas Notícias de Segurança",
        descricao: "Portal internacional com notícias atualizadas sobre cibersegurança.",
        pdf_url: "https://thehackernews.com/",
        slug: "the-hacker-news"
    },
    {
        titulo: "Blog da Kaspersky Brasil",
        descricao: "Artigos e análises sobre segurança digital pela Kaspersky.",
        pdf_url: "https://www.kaspersky.com.br/blog/",
        slug: "blog-kaspersky-brasil"
    },
    {
        titulo: "Center for Internet Security (CIS)",
        descricao: "Organização especializada em benchmarks, CIS Controls e cibersegurança.",
        pdf_url: "https://www.cisecurity.org/",
        slug: "center-internet-security"
    },
    {
        titulo: "Dark Reading - Threat Intelligence",
        descricao: "Portal com análises e notícias focadas em ameaças cibernéticas.",
        pdf_url: "https://www.darkreading.com/",
        slug: "dark-reading"
    },
    {
        titulo: "Fatores Humanos em Cybersegurança",
        descricao: "Artigo acadêmico sobre fatores humanos e segurança da informação.",
        pdf_url: "https://repositorio.ufu.br/bitstream/123456789/36792/1/FatoresHumanosCibersegurança.pdf",
        slug: "fatores-humanos-cyberseguranca"
    },
    {
        titulo: "Cybersecurity: O que você precisa saber",
        descricao: "Artigo explicando conceitos essenciais de cibersegurança.",
        pdf_url: "https://rocketseat.com.br/blog/artigos/post/o-que-voce-precisa-saber-sobre-cybersecurity",
        slug: "cybersecurity-o-que-voce-precisa-saber"
    }
];

// Função para inserir cada artigo
function inserirArtigo(artigo) {
    db.run(
        `INSERT INTO artigos (titulo, descricao, pdf_url, slug)
         VALUES (?, ?, ?, ?)`,
        [artigo.titulo, artigo.descricao, artigo.pdf_url, artigo.slug],
        function(err) {
            if (err) {
                return console.error("Erro ao inserir:", artigo.titulo, "-", err.message);
            }
            console.log("Artigo inserido:", artigo.titulo, "ID:", this.lastID);
        }
    );
}

// Inserir todos
artigos.forEach(a => inserirArtigo(a));

// Fechar o banco após um pequeno delay (inserções são assíncronas)
setTimeout(() => {
    db.close();
    console.log("Banco fechado.");
}, 500);
