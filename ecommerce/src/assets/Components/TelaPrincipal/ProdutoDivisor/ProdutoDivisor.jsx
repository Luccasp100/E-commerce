import './ProdutoDivisor.css'

function ProdutoDivisor() {
    return (
        <section className='produtoDivisorContainer'>
            <div className='fundoColorido'>
                <p className='produtoDivisorOferta'>Oferta do Dia!!</p>
                <h1 className='produtoDivisor'>Apple Watch Series 3</h1>
            </div>
            <img className='imagemProdutoDivisor' src="applewatch.png" alt="imagem do relógio Apple Watch" />
        </section>
    )
}

export default ProdutoDivisor;