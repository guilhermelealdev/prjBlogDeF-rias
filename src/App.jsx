
import "./App.css";
import MudarTema from "./MudarTema";

function App() {
  return (
    <>
      <header>
        <h1>Minhas férias em Londres</h1>

        <p>
          Essa é uma páginca fictícia criada na primeira aula de React. Com o
          objetivo é praticar o JSX usando apenas usando HTML dentro do retur
        </p>
      <div>
      <MudarTema />
      </div>

      </header>

      <div id="introducao">
        <h2>Sobre minhas férias:</h2>
        <p>
          Minhas férias em londres foram incríveis. A cidade mistura cultura e
          modernidade de um jeito único. Andar na cidade é como estar em um
          filme.
        </p>
      </div>

      <div id="primeirosDiasParte">
        <h2>Primeiros Dias</h2>

        <p>
          Fiquei hospedado próximo do centro, o que facilitou bastante os
          passeios
        </p>

        <p>
          No primeiro dia, fiz um passeio leve para conhecer a região e me
          adaptar no cenário. Caminhei bastante pela cidade.
        </p>
      </div>

      <img
        src="https://images.unsplash.com/photo-1529655683826-aba9b3e77383?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Uma foto de longe do relógio de londres"
        width="300"
      />

      <h2>Passeios culturais</h2>
      <div class="passeiosCulturais">
        

        <p>Fui conhecenher o British Museum</p>
        <img
          src="https://plus.unsplash.com/premium_photo-1694475251117-25670174eb58?q=80&w=1927&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="foto de longe do british museum"
          width="300"
        />
      </div>
      <br />
      <div className="passeiosCulturais">
        <p>No terceiro dia, fui ao Big Bang e ao parlatório</p>
        <img
          src="https://plus.unsplash.com/premium_photo-1732481078077-4c46fc8b159f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Foto do big ban mais próximo"
          width="300"
        />
      </div>

      <div id="lista">
        <h4>Coisas que mais gostei</h4>
        <ul>
          <li>Big ban</li>
          <li>Museu</li>
          <li>Metrô</li>
        </ul>
      </div>

      <h2>Vídeo da viagem</h2>
      <p>
        Abaixo está um vídeo do youtube apenas para representar um registro da
        viagem.
      </p>
      <iframe
        src="https://www.youtube.com/embed/XusBJ8ADSH8?si=dMu9Sj3PzEmJi2Uy"
        width="560"
        height="315"
        title="Viagem para Londres"
        allowFullScreen
      ></iframe>

      <footer>
        <p>para mais fotos de viagem: ig @essa_conta_nao_existe_kkkkkkk</p>
      </footer>
    </>
  );
}

export default App;
