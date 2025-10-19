import React, { useState, useEffect } from 'react';
import './CarrosselDescontos.css';

function CarrosselDescontos() {
    const textosDesconto = [
        "10% de descontos em aparelhos eletrônicos",
        "FRETE GRÁTIS para compras acima de R$ 499",
        "Novos cupons liberados a cada semana!",
        "Venha fazer as suas compras!"
    ];

    // 2. Estado para rastrear o índice do texto atual
    const [currentIndex, setCurrentIndex] = useState(0);

    // 3. useEffect para o timer automático
    useEffect(() => {
        // Define o intervalo para mudar o texto a cada 3 segundos (3000ms)
        const intervalId = setInterval(() => {
            setCurrentIndex((prevIndex) => 
                // Avança para o próximo, ou volta para 0 se for o último
                (prevIndex + 1) % textosDesconto.length
            );
        }, 4000); // Mude este valor para ajustar a velocidade

        // Função de limpeza: importante para remover o intervalo quando o componente for desmontado
        return () => clearInterval(intervalId);
    }, [textosDesconto.length]); // A dependência garante que o efeito só rode novamente se o tamanho do array mudar

    return(
        <section className='conteinerDesconto'>
            {/* O key={currentIndex} força o React a "re-renderizar" o <p>, reiniciando a animação CSS a cada troca. */}
            <p key={currentIndex} className='textoDesconto animation-slide-up'>
                {textosDesconto[currentIndex]}
            </p>
        </section>
    );
}

export default CarrosselDescontos;