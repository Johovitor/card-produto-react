import styled from "styled-components";

// Container principal do card
const CardContainer = styled.div`
  width: 320px;
  padding: 20px;
  border-radius: 12px;
  background-color: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

// Nome do produto
const TituloProduto = styled.h2`
  font-size: 1.4rem;
  color: #212529;
  margin: 0;
`;

// Preço do produto
const PrecoProduto = styled.p`
  font-size: 1.1rem;
  color: #495057;
  margin: 0;
  font-weight: bold;
`;

// Botão com cor dinâmica baseada na prop "adicionado"
const BotaoCarrinho = styled.button`
  padding: 12px 16px;
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s ease;

  background-color: ${(props) =>
    props.adicionado ? "#198754" : "#6c757d"};

  &:hover {
    opacity: 0.9;
  }
`;

function CardProduto({ nome, preco, adicionado }) {
  return (
    <CardContainer>
      <TituloProduto>{nome}</TituloProduto>
      <PrecoProduto>R$ {preco}</PrecoProduto>
      <BotaoCarrinho adicionado={adicionado}>
        Adicionar ao carrinho
      </BotaoCarrinho>
    </CardContainer>
  );
}

export default CardProduto;