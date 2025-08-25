let caixa = document.querySelector('.caixa');

function abrirImagem(imagem, descricao){
    let url = `imagem.html?imagem=${encodeURIComponent(imagem)}&descricao=${encodeURIComponent(descricao)}`;
    window.open(url, '_blank');
}