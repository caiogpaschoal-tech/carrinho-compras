let totalGeral = 0; // Variável global para armazenar o total da compra

function adicionar() {
  // 1. Obter os valores do produto e quantidade
  const selectProduto = document.getElementById('produto');
  const valorProdutoCompleto = selectProduto.value;
  const partesProduto = valorProdutoCompleto.split(' - R$');
  const nomeProduto = partesProduto[0];
  const precoProduto = parseFloat(partesProduto[1]);

  const inputQuantidade = document.getElementById('quantidade');
  const quantidade = parseInt(inputQuantidade.value);

  // Validação
  if (isNaN(quantidade) || quantidade <= 0) {
    alert('Por favor, insira uma quantidade válida.');
    return;
  }

  // 2. Calcular o subtotal
  const subtotal = precoProduto * quantidade;

  // 3. Adicionar o item ao carrinho (seção 'lista-produtos')
  const listaProdutos = document.getElementById('lista-produtos');
  
  // Cria o HTML para o novo item
  const novoItemHTML = `
    <section class="carrinho__produtos__produto">
      <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${subtotal}</span>
    </section>
  `;
  
  // Adiciona o novo item ao final da lista
  listaProdutos.innerHTML = listaProdutos.innerHTML + novoItemHTML;

  // 4. Atualizar o valor total
  totalGeral = totalGeral + subtotal;
  const valorTotalElemento = document.getElementById('valor-total');
  valorTotalElemento.textContent = `R$${totalGeral}`; // Usamos textContent para atualizar o texto do elemento
  
  // Opcional: Limpar os campos do formulário após adicionar
  inputQuantidade.value = '';
}

// A função 'limpar()' pode ser usada para resetar tudo
function limpar() {
    totalGeral = 0;
    document.getElementById('lista-produtos').innerHTML = ''; // Limpa o conteúdo da lista
    document.getElementById('valor-total').textContent = 'R$0'; // Reseta o valor total
    document.getElementById('produto').selectedIndex = 0;
    document.getElementById('quantidade').value = '';
}