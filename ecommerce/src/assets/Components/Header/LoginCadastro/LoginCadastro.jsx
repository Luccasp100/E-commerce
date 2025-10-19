import React, { useState } from 'react';
import './LoginCadastro.css'; // Não se esqueça de importar o CSS

function LoginCadastro() {
    // 1. Define o estado para rastrear qual modo está ativo: 'login' ou 'cadastro'
    const [modoAtivo, setModoAtivo] = useState('login');

    // 2. Define o título e o texto do botão principal com base no estado
    const isLogin = modoAtivo === 'login';
    const mainButtonText = isLogin ? 'Logar' : 'Cadastrar';
    const otherButtonText = isLogin ? 'Cadastrar' : 'Login';

    // 3. Função para alternar o modo
    const toggleMode = () => {
        setModoAtivo(isLogin ? 'cadastro' : 'login');
    };

    return (
        <>
            <div className="login-cadastro-card">
                {/* Seletor (Aba) */}
                <div className="seletor-container">
                    {/* Botão de Login - Ativo se isLogin for true */}
                    <button
                        className={`seletor-btn ${isLogin ? 'ativo' : ''}`}
                        onClick={() => setModoAtivo('login')}
                    >
                        Login
                    </button>

                    {/* Botão de Cadastro - Ativo se isLogin for false */}
                    <button
                        className={`seletor-btn ${!isLogin ? 'ativo' : ''}`}
                        onClick={() => setModoAtivo('cadastro')}
                    >
                        Cadastrar
                    </button>
                </div>

                {/* Campos do Formulário */}
                <div className="campos-formulario">
                    <label>E-mail</label>
                    <input type="text" placeholder='Digite o seu E-mail' />

                    <label>Senha</label>
                    <input type="password" placeholder='Digite a sua senha' />
                </div>

                {/* Botão Principal - Muda o texto com base no estado */}
                <button className="main-btn">
                    {mainButtonText}
                </button>

                {/* Você pode adicionar aqui um campo de "Confirmar Senha" se for o modo Cadastro */}
                {/*
            {!isLogin && (
                <>
                    <label>Confirmar Senha</label>
                    <input type="password" placeholder='Confirme a sua senha' />
                </>
            )}
            */}
            </div>
        </>
    );
}

export default LoginCadastro;