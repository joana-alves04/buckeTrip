import { useState } from "react";
import FormDestino from "./FormDestino";
import DestinoCard from "./DestinoCard";

export default function ListaDestinos(props) {
    const [pesquisa, setPesquisa] = useState("");
    const [filtroEstado, setFiltroEstado] = useState("todos");

    function mudarPesquisa(event) {
        setPesquisa(event.target.value);
    }

    function mudarFiltroEstado(event) {
        setFiltroEstado(event.target.value);
    }

    const textoPesquisa = pesquisa.trim().toLowerCase();

    // Filtra os destinos pelo texto pesquisado
    const destinosFiltrados = props.dados.filter(function (destino) {
        const correspondePais = destino.pais.toLowerCase().includes(textoPesquisa);
        const correspondeCapital = destino.capital.toLowerCase().includes(textoPesquisa);
        return correspondePais || correspondeCapital;
    });

    if (props.paginaAtiva === "explorar") {
        let destinosAPI = destinosFiltrados.filter(function (destino) {
            return destino.criadoPeloUser !== true;
        });

        // Ao escrever na pesquisa, procura em todos os países da API
        if (textoPesquisa !== "") {
            const nomesJaNaLista = props.dados.map(function (item) {
                return item.pais.toLowerCase();
            });

            const resultadosGlobais = props.todosAPI.filter(function (item) {
                const correspondePais = item.pais.toLowerCase().includes(textoPesquisa);
                const correspondeCapital = item.capital.toLowerCase().includes(textoPesquisa);
                const naoEstaNaLista = !nomesJaNaLista.includes(item.pais.toLowerCase());
                return (correspondePais || correspondeCapital) && naoEstaNaLista;
            });

            destinosAPI = [...destinosAPI, ...resultadosGlobais];
        }

        return (
            <div>
                <div className="banner-hero-full d-flex flex-column justify-content-center align-items-center text-center px-3 mb-5">
                    <div className="container">
                        <h1 className="display-3 fw-bold mb-3">
                            Descobre o mundo, um destino de cada vez
                        </h1>
                        <p className="lead mx-auto mb-4" style={{ maxWidth: "600px" }}>
                            Guarda os países que sonhas visitar, regista os que já conheceste e escreve as tuas notas de viagem.
                        </p>
                        <a href="#seccao-explorar" className="btn-hero-outline d-inline-block">
                            EXPLORAR DESTINOS
                        </a>
                    </div>
                </div>

                <div id="seccao-explorar" className="container" style={{ scrollMarginTop: "95px" }}>
                    <div className="row pt-2 mb-3">
                        <div className="col-md-5 mb-2">
                            <input
                                type="text"
                                className="form-control barra-pesquisa-moderna"
                                placeholder="Pesquisar país ou capital (inglês)..."
                                value={pesquisa}
                                onChange={mudarPesquisa}
                            />
                        </div>
                    </div>

                    <div className="d-flex flex-wrap align-items-center mt-3 mb-4 gap-3">
                        <h2 className="titulo-seccao mb-0">BuckeTrip sugere {destinosAPI.length} países</h2>
                        <button className="btn btn-amarelo px-3" onClick={props.aoReporDados}>
                            Novos Países
                        </button>
                    </div>

                    <div className="row">
                        {destinosAPI.map(function (destino) {
                            return (
                                <DestinoCard
                                    key={destino.id}
                                    id={destino.id}
                                    pais={destino.pais}
                                    capital={destino.capital}
                                    img={destino.img}
                                    nota={destino.nota}
                                    visitado={destino.visitado}
                                    criadoPeloUser={destino.criadoPeloUser}
                                    aoApagarDestino={props.aoApagarDestino}
                                    aoAlternarVisitado={props.aoAlternarVisitado}
                                    aoEditarNota={props.aoEditarNota}
                                    aoAlternarMeuDestino={props.aoAlternarMeuDestino}
                                    aoVerSobrePais={props.aoVerSobrePais}
                                />
                            );
                        })}
                    </div>

                    <div className="text-center mt-3 mb-5">
                        <button className="btn btn-azul px-4 py-2" onClick={props.aoCarregarMais}>
                            Carregar mais países
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    let tituloTopo = "Os Meus Destinos";
    let listaTopo = destinosFiltrados.filter(function (destino) {
        return destino.criadoPeloUser === true;
    });
    let formularioNovoDestino = (
        <FormDestino dados={props.dados} aoAdicionarDestino={props.aoAdicionarDestino} />
    );

    if (filtroEstado === "por_visitar") {
        tituloTopo = "Países por visitar";
        listaTopo = destinosFiltrados.filter(function (destino) {
            return destino.criadoPeloUser === true && destino.visitado === false;
        });
        formularioNovoDestino = null;
    }

    if (filtroEstado === "visitados") {
        tituloTopo = "Países visitados";
        listaTopo = destinosFiltrados.filter(function (destino) {
            return destino.visitado === true;
        });
        formularioNovoDestino = null;
    }

    let mensagemVazia = null;
    if (listaTopo.length === 0) {
        mensagemVazia = (
            <div className="col text-center my-5">
                <p className="lead text-muted">Ainda não tens nada.</p>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="row mt-4 mb-3">
                <div className="col-md-4 mb-2">
                    <input
                        type="text"
                        className="form-control barra-pesquisa-moderna"
                        placeholder="Pesquisar nos meus destinos..."
                        value={pesquisa}
                        onChange={mudarPesquisa}
                    />
                </div>
                <div className="col-md-4 mb-2">
                    <select className="form-select barra-pesquisa-moderna" value={filtroEstado} onChange={mudarFiltroEstado}>
                        <option value="todos">Os Meus Destinos</option>
                        <option value="por_visitar">Por visitar</option>
                        <option value="visitados">Já visitei</option>
                    </select>
                </div>
            </div>

            <h2 className="titulo-seccao mt-3 mb-4">{tituloTopo} ({listaTopo.length})</h2>
            <div className="row">
                {formularioNovoDestino}

                {listaTopo.map(function (destino) {
                    return (
                        <DestinoCard
                            key={destino.id}
                            id={destino.id}
                            pais={destino.pais}
                            capital={destino.capital}
                            img={destino.img}
                            nota={destino.nota}
                            visitado={destino.visitado}
                            criadoPeloUser={destino.criadoPeloUser}
                            aoApagarDestino={props.aoApagarDestino}
                            aoAlternarVisitado={props.aoAlternarVisitado}
                            aoEditarNota={props.aoEditarNota}
                            aoAlternarMeuDestino={props.aoAlternarMeuDestino}
                            aoVerSobrePais={props.aoVerSobrePais}
                        />
                    );
                })}

                {mensagemVazia}
            </div>
        </div>
    );
}