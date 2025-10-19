import React, { useState } from 'react';
import './CarrosselDeImagens.css';

// 1. Array de Imagens: Define apenas os caminhos das imagens
const imagens = [
    "/CarrosselDeImagens/Notebook01.png", // Sua primeira imagem de exemplo
    "/CarrosselDeImagens/Notebook02.png",
    "/CarrosselDeImagens/Notebook03.png"
    // Adicione mais caminhos de imagem conforme necessário
];

function CarrosselDeImagens() {
    // Estado para rastrear o índice da imagem atual
    const [currentIndex, setCurrentIndex] = useState(0);

    // Caminho da imagem atualmente selecionada
    const imagemAtual = imagens[currentIndex];
    
    // Caminho da seta (é a mesma para ambos os lados)
    const setaPath = "/CarrosselDeImagens/SetaDireita.png";

    // Função para avançar (Próximo)
    const nextSlide = () => {
        // Usa o operador módulo (%) para circular: 0 -> 1 -> 2 -> 0
        setCurrentIndex((prevIndex) => (prevIndex + 1) % imagens.length);
    };

    // Função para voltar (Anterior)
    const prevSlide = () => {
        // Usa a fórmula (x - 1 + N) % N para voltar e circular: 2 -> 1 -> 0 -> 2
        setCurrentIndex((prevIndex) => 
            (prevIndex - 1 + imagens.length) % imagens.length
        );
    };

    return (
        <div className='carousel-container'>
            {/* Seta para a Esquerda (Anterior) */}
            <img 
                src={setaPath} 
                alt="Seta Anterior" 
                className="arrow left-arrow"
                onClick={prevSlide}
            />

            {/* Imagem do Carrossel */}
            <div className="carousel-content">
                <img 
                    key={currentIndex} // A key é crucial para que o React force a re-renderização/animação
                    src={imagemAtual} 
                    alt={`Slide ${currentIndex + 1}`} 
                    className="product-image"
                />
            </div>

            {/* Seta para a Direita (Próximo) */}
            <img 
                src={setaPath} 
                alt="Seta Próxima" 
                className="arrow right-arrow"
                onClick={nextSlide}
            />
        </div>
    );
}

export default CarrosselDeImagens;