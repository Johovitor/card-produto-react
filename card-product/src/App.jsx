import CardProduto from "./components/CardProduto";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        backgroundColor: "#f8f9fa",
      }}
    >
      <CardProduto
        nome="Mouse Gamer RGB"
        preco="149,90"
        adicionado={true}
      />

      <CardProduto
        nome="Teclado Mecânico"
        preco="299,90"
        adicionado={false}
      />
    </div>
  );
}

export default App;