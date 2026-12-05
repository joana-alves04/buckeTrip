import { useState, useEffect } from "react";
import Cabecalho from "./components/Cabecalho";
import ListaDestinos from "./components/ListaDestinos";
import SobrePais from "./components/SobrePais";

function App() {
  const [destinos, setDestinos] = useState([]);
  const [todosAPI, setTodosAPI] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [paginaAtiva, setPaginaAtiva] = useState("explorar");
  const [paisParaPesquisar, setPaisParaPesquisar] = useState("");

  function mudarPagina(novaPagina) {
    setPaisParaPesquisar("");
    setPaginaAtiva(novaPagina);
    window.scrollTo(0, 0);
  }

  function verSobrePais(nomePais) {
    setPaisParaPesquisar(nomePais);
    setPaginaAtiva("sobre");
    window.scrollTo(0, 0);
  }

  // busca todos os países à API
  function carregarDaAPI() {
    setIsLoading(true);
    fetch("https://countriesnow.space/api/v0.1/countries/capital")
      .then(function (response) {
        return response.json();
      })
      .then(function (resultado) {
        const paisesCompletos = resultado.data.filter(function (item) {
          return item.capital !== "" && item.iso2 !== "";
        });

        const listaCompleta = paisesCompletos.map(function (item, index) {
          const codigo = item.iso2.toLowerCase();
          const urlBandeira = "https://flagcdn.com/w320/" + codigo + ".png";

          return {
            id: item.iso2 + index,
            pais: item.name,
            capital: item.capital,
            img: urlBandeira,
            nota: "Sem notas.",
            visitado: false,
            criadoPeloUser: false
          };
        });

        const listaBaralhada = [...listaCompleta].sort(function () {
          return Math.random() - 0.5;
        });
        const listaInicial = listaBaralhada.slice(0, 16);

        setTodosAPI(listaCompleta);
        setDestinos(listaInicial);
        localStorage.setItem("todosPaisesAPI", JSON.stringify(listaCompleta));
        localStorage.setItem("roteiroViagens", JSON.stringify(listaInicial));
        setIsLoading(false);
      })
      .catch(function (erro) {
        console.log("Erro ao ligar à API:", erro);
        setIsLoading(false);
      });
  }

  // carrega mais 16 países sem repetir 
  function carregarMaisDaAPI() {
    const nomesExistentes = destinos.map(function (destino) {
      return destino.pais.toLowerCase();
    });

    const paisesNovos = todosAPI.filter(function (item) {
      return !nomesExistentes.includes(item.pais.toLowerCase());
    });

    if (paisesNovos.length === 0) {
      alert("Já carregaste todos os países disponíveis!");
      return;
    }

    const listaBaralhada = [...paisesNovos].sort(function () {
      return Math.random() - 0.5;
    });
    const maisDezasseis = listaBaralhada.slice(0, 16);

    const novaLista = [...destinos, ...maisDezasseis];
    atualizarLista(novaLista);
  }

  useEffect(function () {
    const dadosGuardados = localStorage.getItem("roteiroViagens");
    const apiGuardada = localStorage.getItem("todosPaisesAPI");

    if (dadosGuardados && apiGuardada) {
      setDestinos(JSON.parse(dadosGuardados));
      setTodosAPI(JSON.parse(apiGuardada));
      setIsLoading(false);
    } else {
      carregarDaAPI();
    }
  }, []);

  function atualizarLista(novaLista) {
    setDestinos(novaLista);
    localStorage.setItem("roteiroViagens", JSON.stringify(novaLista));
  }

  function adicionarDestino(novoDestino) {
    const listaSemRepetido = destinos.filter(function (destino) {
      return destino.pais.toLowerCase() !== novoDestino.pais.trim().toLowerCase();
    });
    const novaLista = [novoDestino, ...listaSemRepetido];
    atualizarLista(novaLista);
  }

  function apagarDestino(idParaApagar) {
    const novaLista = destinos.filter(function (destino) {
      return destino.id !== idParaApagar;
    });
    atualizarLista(novaLista);
  }

  function alternarVisitado(idParaAlterar) {
    let existeNaLista = false;

    const novaLista = destinos.map(function (destino) {
      if (destino.id === idParaAlterar) {
        existeNaLista = true;
        const novoEstadoVisitado = !destino.visitado;
        let manterNosMeusDestinos = destino.criadoPeloUser;

        if (novoEstadoVisitado === true) {
          manterNosMeusDestinos = false;
        }

        return {
          id: destino.id,
          pais: destino.pais,
          capital: destino.capital,
          img: destino.img,
          nota: destino.nota,
          visitado: novoEstadoVisitado,
          criadoPeloUser: manterNosMeusDestinos
        };
      }
      return destino;
    });

    if (existeNaLista) {
      atualizarLista(novaLista);
    } else {
      const paisEncontrado = todosAPI.find(function (item) {
        return item.id === idParaAlterar;
      });
      if (paisEncontrado) {
        const novoCartao = {
          id: paisEncontrado.id,
          pais: paisEncontrado.pais,
          capital: paisEncontrado.capital,
          img: paisEncontrado.img,
          nota: paisEncontrado.nota,
          visitado: true,
          criadoPeloUser: false
        };
        atualizarLista([...destinos, novoCartao]);
      }
    }
  }

  function editarNota(idParaEditar, novaNota) {
    let existeNaLista = false;

    const novaLista = destinos.map(function (destino) {
      if (destino.id === idParaEditar) {
        existeNaLista = true;
        return {
          id: destino.id,
          pais: destino.pais,
          capital: destino.capital,
          img: destino.img,
          nota: novaNota,
          visitado: destino.visitado,
          criadoPeloUser: true
        };
      }
      return destino;
    });

    if (existeNaLista) {
      atualizarLista(novaLista);
    } else {
      const paisEncontrado = todosAPI.find(function (item) {
        return item.id === idParaEditar;
      });
      if (paisEncontrado) {
        const novoCartao = {
          id: paisEncontrado.id,
          pais: paisEncontrado.pais,
          capital: paisEncontrado.capital,
          img: paisEncontrado.img,
          nota: novaNota,
          visitado: false,
          criadoPeloUser: true
        };
        atualizarLista([novoCartao, ...destinos]);
      }
    }
  }

  function alternarMeuDestino(idParaAlterar) {
    let existeNaLista = false;

    const novaLista = destinos.map(function (destino) {
      if (destino.id === idParaAlterar) {
        existeNaLista = true;
        const vaiParaMeusDestinos = !destino.criadoPeloUser;
        let notaAtualizada = destino.nota;

        if (vaiParaMeusDestinos === true) {
          const resposta = prompt("Queres adicionar uma nota de viagem para " + destino.pais + "? (Opcional)");
          if (resposta !== null && resposta.trim() !== "") {
            notaAtualizada = resposta.trim();
          }
        } else if (destino.visitado === false) {
          notaAtualizada = "Sem notas.";
        }

        return {
          id: destino.id,
          pais: destino.pais,
          capital: destino.capital,
          img: destino.img,
          nota: notaAtualizada,
          visitado: destino.visitado,
          criadoPeloUser: vaiParaMeusDestinos
        };
      }
      return destino;
    });

    if (existeNaLista) {
      atualizarLista(novaLista);
    } else {
      const paisEncontrado = todosAPI.find(function (item) {
        return item.id === idParaAlterar;
      });
      if (paisEncontrado) {
        let notaInicial = paisEncontrado.nota;
        const resposta = prompt("Queres adicionar uma nota de viagem para " + paisEncontrado.pais + "? (Opcional)");
        if (resposta !== null && resposta.trim() !== "") {
          notaInicial = resposta.trim();
        }

        const novoCartao = {
          id: paisEncontrado.id,
          pais: paisEncontrado.pais,
          capital: paisEncontrado.capital,
          img: paisEncontrado.img,
          nota: notaInicial,
          visitado: false,
          criadoPeloUser: true
        };
        atualizarLista([novoCartao, ...destinos]);
      }
    }
  }

  if (isLoading && destinos.length === 0) {
    return (
      <div>
        <header>
          <Cabecalho paginaAtiva={paginaAtiva} aoMudarPagina={mudarPagina} />
        </header>
        <main style={{ paddingTop: "90px" }}>
          <div className="container mt-3">
            <p className="lead">A carregar destinos...</p>
          </div>
        </main>
      </div>
    );
  }

  let espacoTopo = { paddingTop: "85px" };
  if (paginaAtiva === "explorar") {
    espacoTopo = {};
  }

  let conteudoPrincipal = (
    <ListaDestinos
      paginaAtiva={paginaAtiva}
      dados={destinos}
      todosAPI={todosAPI}
      aoAdicionarDestino={adicionarDestino}
      aoApagarDestino={apagarDestino}
      aoAlternarVisitado={alternarVisitado}
      aoEditarNota={editarNota}
      aoAlternarMeuDestino={alternarMeuDestino}
      aoCarregarMais={carregarMaisDaAPI}
      aoReporDados={carregarDaAPI}
      aoVerSobrePais={verSobrePais}
    />
  );

  if (paginaAtiva === "sobre") {
    conteudoPrincipal = (
      <SobrePais
        dados={destinos}
        todosAPI={todosAPI}
        paisInicial={paisParaPesquisar}
      />
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <header>
        <Cabecalho paginaAtiva={paginaAtiva} aoMudarPagina={mudarPagina} />
      </header>
      <main className="flex-grow-1" style={espacoTopo}>
        {conteudoPrincipal}
      </main>
      <footer className="rodape-bucketrip text-center py-4 mt-5">
        <div className="container">
          <p className="mb-1 text-light fw-semibold">Joana Alves | 119535</p>
          <p className="mb-1 text-light fw-semibold">Tecnologias e Desenvolvimento Web | David Oliveira</p>
          <p className="mb-1 text-light fw-semibold">DeCA | Universidade de Aveiro</p>
          <p className="mb-0 text-white">
            Dados obtidos através da{" "}
            <a href="https://countriesnow.space/" target="_blank" rel="noreferrer" className="link-rodape">
              CountriesNow API
            </a>
            ,{" "}
            <a href="https://flagcdn.com/" target="_blank" rel="noreferrer" className="link-rodape">
              FlagCDN
            </a>
            {" "}e{" "}
            <a href="https://pt.wikipedia.org/w/api.php" target="_blank" rel="noreferrer" className="link-rodape">
              Wikipedia API
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;