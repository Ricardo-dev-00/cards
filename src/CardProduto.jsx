import React, { useState } from 'react';
import styled from 'styled-components';

const CardContainer = styled.div`
  width: 320px;
  margin: 24px;
  border: none;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.10);
  padding: 32px 24px 24px 24px;
  background: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: box-shadow 0.2s, transform 0.2s;
  font-family: 'Segoe UI', Arial, sans-serif;
  position: relative;
  &:hover {
    box-shadow: 0 8px 32px rgba(25,135,84,0.15);
    transform: translateY(-4px) scale(1.03);
  }
  @media (max-width: 900px) {
    width: 100%;
    margin: 16px 0;
    padding: 16px;
    border-radius: 12px;
  }
`;
const ProdutoImagem = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 18px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;

const ProdutoNome = styled.h2`
  font-size: 1.35rem;
  margin-bottom: 8px;
  color: #198754;
  font-weight: 600;
  text-align: center;
`;

const ProdutoPreco = styled.p`
  font-size: 1.1rem;
  color: #343a40;
  margin-bottom: 18px;
  font-weight: 500;
`;

const BotaoAdicionar = styled.button`
  padding: 12px 32px;
  font-size: 1rem;
  border: none;
  border-radius: 6px;
  color: #fff;
  background-color: ${props => props.adicionado ? '#198754' : '#6c757d'};
  cursor: pointer;
  font-weight: 600;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.07);
  transition: background 0.2s, transform 0.2s;
  &:hover {
    opacity: 0.95;
    transform: scale(1.04);
  }
`;


const produtos = [
  {
    nome: 'Fone de Ouvido Bluetooth',
    preco: 'R$ 199,90',
    imagem: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
  },
  {
    nome: 'Mouse Gamer RGB',
    preco: 'R$ 149,90',
    imagem: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80',
  },
];


const CardsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
  padding: 16px 0;
`;


const CardProduto = () => {
  const [adicionados, setAdicionados] = useState([false, false]);

  const handleAdicionar = idx => {
    setAdicionados(adicionados => {
      const novo = [...adicionados];
      novo[idx] = true;
      return novo;
    });
  };

  return (
    <CardsWrapper>
      {produtos.map((produto, idx) => (
        <CardContainer key={produto.nome}>
          <ProdutoImagem src={produto.imagem} alt={produto.nome} />
          <ProdutoNome>{produto.nome}</ProdutoNome>
          <ProdutoPreco>{produto.preco}</ProdutoPreco>
          <BotaoAdicionar adicionado={adicionados[idx]} onClick={() => handleAdicionar(idx)}>
            {adicionados[idx] ? 'Adicionado!' : 'Adicionar ao carrinho'}
          </BotaoAdicionar>
        </CardContainer>
      ))}
    </CardsWrapper>
  );
};

export default CardProduto;
