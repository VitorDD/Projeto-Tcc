fetch("/api/artigos")
    .then(res => res.json())
    .then(artigos => {
        const container = document.getElementById("lista-artigos");

        artigos.forEach(a => {
            const div = document.createElement("div");
            div.className = "article-option";

            div.innerHTML = `
                <a href="${a.pdf_url}" target="_blank">
                    ${a.titulo}
                </a>
            `;

            container.appendChild(div);
        });
    })
    .catch(err => {
        console.error("Erro ao carregar artigos:", err);
    });
