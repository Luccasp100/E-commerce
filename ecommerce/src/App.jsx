import { BrowserRouter, Route, Routes } from "react-router-dom";
import './app.css'
import Footer from './assets/Components/Footer/Footer';
import Header from "./assets/Components/Header/Header";
import TelaPrincipal from './assets/Components/TelaPrincipal/TelaPrincipal';
import LoginCadastro from "./assets/Components/Header/LoginCadastro/LoginCadastro";

function App() {
  function LoginScreen() {
    return (
      <div className="login-screen-container">
        <LoginCadastro />
      </div>
    )
  }

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <TelaPrincipal />
            </>
          } />
          <Route path="/login" element={<LoginScreen />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App;
