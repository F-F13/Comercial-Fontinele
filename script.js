function filtrar(categoria) {
    let produtos = document.querySelectorAll('.produto');

    produtos.forEach(function(produto) {
        if (categoria === 'todos') {
            produto.style.display = "block";
        } else {
            if (produto.classList.contains(categoria)) {
                produto.style.display = "block";
            } else {
                produto.style.display = "none";
            }
        }
    });
}