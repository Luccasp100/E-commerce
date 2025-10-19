import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
    return (
        <section className="headerContainer">
            <header className="headerTopo">
                <h1 className="headerTituloSite">E-commerce</h1>
                <Link to="/login" className="headerLogin">Login</Link>
            </header>

            <nav className="navContainer">
                <ul className="navListaItens">
                    <li className="navItens"><Link to="/">Home</Link></li>
                    <li className="navItens"><a href="#">Produtos <span>&#x25BE;</span></a></li>
                    <li className="navItens"><a href="#">Eletrônicos <span>&#x25BE;</span></a></li>
                    <li className="navItens"><a href="#">Esportes <span>&#x25BE;</span></a></li>
                    <li className="navItens"><a href="#">Mais vendidos</a></li>
                    <li className="navItens"><a href="#">Sobre nós</a></li>
                </ul>
            </nav>
            <hr className="headerDivisor" />
        </section>
    )
}

export default Header;