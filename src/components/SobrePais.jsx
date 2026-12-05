import { useState, useEffect } from "react";

const API_URL = "https://pt.wikipedia.org/w/api.php";
const EN_API_URL = "https://en.wikipedia.org/w/api.php";

export default function SobrePais(props) {
    const [termo, setTermo] = useState("");
    const [tituloEncontrado, setTituloEncontrado] = useState("");
    const [resumo, setResumo] = useState("");
    const [imagem, setImagem] = useState("");
    const [aProcurar, setAProcurar] = useState(false);

    const exemplos = ["Portugal", "Japão", "Brasil", "França", "Itália", "Islândia"];

    function mudarTermo(event) {
        setTermo(event.target.value);
    }

    function procurarNaWikipedia(nomePais) {
        if (nomePais.trim() === "") {
            alert("Escreve o nome de um país para pesquisar.");
            return;
        }

        setAProcurar(true);
        setResumo("");
        setImagem("");

        const parametros = "?action=query&format=json&origin=*&prop=extracts|pageimages&exintro=true&exsentences=3&explaintext=true&redirects=1&pithumbsize=500&titles=" + nomePais.trim();

        fetch(API_URL + parametros)
            .then(function (response) {
                return response.json();
            })
            .then(function (dadosPT) {
                let paginaPT = null;
                for (let id in dadosPT.query.pages) {
                    paginaPT = dadosPT.query.pages[id];
                }

                if (paginaPT && !paginaPT.missing && paginaPT.extract) {
                    setTituloEncontrado(paginaPT.title);
                    setResumo(paginaPT.extract);
                    if (paginaPT.thumbnail) {
                        setImagem(paginaPT.thumbnail.source);
                    }
                    setAProcurar(false);
                } else {
                    fetch(EN_API_URL + parametros)
                        .then(function (response) {
                            return response.json();
                        })
                        .then(function (dadosEN) {
                            let paginaEN = null;
                            for (let id in dadosEN.query.pages) {
                                paginaEN = dadosEN.query.pages[id];
                            }

                            if (paginaEN && !paginaEN.missing && paginaEN.extract) {
                                setTituloEncontrado(paginaEN.title);
                                setResumo(paginaEN.extract);
                                if (paginaEN.thumbnail) {
                                    setImagem(paginaEN.thumbnail.source);
                                }
                            } else {
                                setTituloEncontrado(nomePais);
                                setResumo("Não foram encontradas informações sobre este país.");
                            }
                            setAProcurar(false);
                        })
                        .catch(function () {
                            setAProcurar(false);
                            alert("Erro ao procurar.");
                        });
                }
            })
            .catch(function () {
                setAProcurar(false);
                alert("Erro ao ligar à API.");
            });
    }

    // Carrega o país escolhido ou escolhe um país aleatório
    useEffect(function () {
        if (props.paisInicial && props.paisInicial !== "") {
            setTermo(props.paisInicial);
            procurarNaWikipedia(props.paisInicial);
        } else if (props.todosAPI && props.todosAPI.length > 0) {
            const indiceRandom = Math.floor(Math.random() * props.todosAPI.length);
            const paisRandom = props.todosAPI[indiceRandom].pais;
            setTermo(paisRandom);
            procurarNaWikipedia(paisRandom);
        }
    }, [props.paisInicial, props.todosAPI.length]);

    function submeterPesquisa(event) {
        event.preventDefault();
        procurarNaWikipedia(termo);
    }

    const meusDestinos = props.dados.filter(function (item) {
        return item.criadoPeloUser === true;
    });

    let botoesMeusDestinos = null;
    if (meusDestinos.length > 0) {
        botoesMeusDestinos = (
            <div className="mb-3">
                <span className="me-2 text-muted">Os teus destinos:</span>
                {meusDestinos.map(function (destino) {
                    return (
                        <button
                            key={destino.id}
                            type="button"
                            className="btn btn-amarelo btn-sm me-2 mb-1"
                            onClick={function () {
                                setTermo(destino.pais);
                                procurarNaWikipedia(destino.pais);
                            }}
                        >
                            {destino.pais}
                        </button>
                    );
                })}
            </div>
        );
    }

    let zonaResultado = null;

    if (aProcurar === true) {
        zonaResultado = <p className="lead">A procurar informações...</p>;
    } else if (resumo !== "") {
        let imagemCartao = null;
        if (imagem !== "") {
            imagemCartao = (
                <div className="col-md-4 text-center mb-3 mb-md-0">
                    <img
                        src={imagem}
                        alt={tituloEncontrado}
                        className="img-fluid rounded-4 border"
                    />
                </div>
            );
        }

        zonaResultado = (
            <div className="card cartao-destino p-4 mt-3 mb-5">
                <div className="row align-items-center">
                    {imagemCartao}
                    <div className="col">
                        <h3 className="fw-bold mb-3" style={{ color: "#006199" }}>
                            {tituloEncontrado}
                        </h3>
                        <p className="card-text">{resumo}</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <h2 className="titulo-seccao mb-2">Saber mais sobre um País</h2>
            <p className="text-muted mb-4">
                Pesquisa qualquer país para obter mais informações.
            </p>

            <form onSubmit={submeterPesquisa} className="row mb-3">
                <div className="col-md-5 mb-2">
                    <input
                        type="text"
                        className="form-control barra-pesquisa-moderna"
                        placeholder="Ex: Japão, Portugal, Spain..."
                        value={termo}
                        onChange={mudarTermo}
                    />
                </div>
                <div className="col-md-3 mb-2">
                    <button type="submit" className="btn btn-azul w-100 py-2">
                        Pesquisar País
                    </button>
                </div>
            </form>

            <div className="mb-3">
                <span className="me-2 text-muted">Exemplos:</span>
                {exemplos.map(function (paisExemplo) {
                    return (
                        <button
                            key={paisExemplo}
                            type="button"
                            className="btn btn-outline-azul btn-sm me-2 mb-1"
                            onClick={function () {
                                setTermo(paisExemplo);
                                procurarNaWikipedia(paisExemplo);
                            }}
                        >
                            {paisExemplo}
                        </button>
                    );
                })}
            </div>

            {botoesMeusDestinos}
            {zonaResultado}
        </div>
    );
}