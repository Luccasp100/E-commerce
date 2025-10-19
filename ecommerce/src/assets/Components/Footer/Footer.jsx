import './Footer.css'

function Footer() {
    return (
        <footer className='footerEspaco'>
            <hr className="footerDivisor" />
            <section className='footerContainer'>
                <div className='footerLinks'>
                    <p className='footerSiteFeito'>Site Desenvolvido por Luccas</p>
                    <div className='footerIcones'>
                        <a href="#">
                            <img className='footerImagem' src="./GitHub.png" alt="imagem do github" />
                        </a>
                        <a href="#">
                            <img className='footerImagem' src="./Linkedin.png" alt="imagem do linkedin" />
                        </a>
                    </div>
                </div>
            </section>
            <p className='footerCopyright'>© Todos os direitos reservados por Luccas Fernandes 2025</p>
        </footer>
    )
}

export default Footer;