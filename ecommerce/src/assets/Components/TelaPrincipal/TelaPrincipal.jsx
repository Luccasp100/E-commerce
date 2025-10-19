import CarrosselDeImagens from "./CarrosselDeImagens/CarrosselDeImagens";
import CarrosselDescontos from "./CarrosselDescontos/CarrosselDescontos";
import ProdutoDivisor from "./ProdutoDivisor/ProdutoDivisor";

function TelaPrincipal() {
    return (
        <>
        <CarrosselDeImagens/>
        <ProdutoDivisor/>
        <CarrosselDescontos/>        
        </>
    )
}

export default TelaPrincipal;