import { useState } from "react";

export default function DestinoCard(props) {
    const [aEditar, setAEditar] = useState(false);
    const [textoNota, setTextoNota] = useState(props.nota);

    function mudarTextoNota(event) {
        setTextoNota(event.target.value);
    }

    function guardarEdicao(event) {
        event.stopPropagation();
        props.aoEditarNota(props.id, textoNota);
        setAEditar(false);
    }

    function clicarApagar(event) {
        event.stopPropagation();
        props.aoApagarDestino(props.id);
    }

    function clicarVisitado(event) {
        event.stopPropagation();
        props.aoAlternarVisitado(props.id);
    }

    function clicarMeuDestino(event) {
        event.stopPropagation();
        props.aoAlternarMeuDestino(props.id);
    }

    function clicarCartao() {
        if (aEditar === false && props.aoVerSobrePais) {
            props.aoVerSobrePais(props.pais);
        }
    }

    // Cor e texto da etiqueta e do botão
    let textoEtiqueta = "Por visitar";
    let corEtiqueta = "badge rounded-pill px-3 py-2 shadow-sm";
    let estiloEtiqueta = { backgroundColor: "#F4EB6C", color: "#003859" };
    let textoBotaoVisitado = "Já visitei";
    let corBotaoVisitado = "btn btn-outline-success btn-sm rounded-pill me-1 mb-1";

    if (props.visitado === true) {
        textoEtiqueta = "Visitado";
        corEtiqueta = "badge rounded-pill bg-success px-3 py-2 shadow-sm";
        estiloEtiqueta = {};
        textoBotaoVisitado = "Desmarcar";
        corBotaoVisitado = "btn btn-success btn-sm rounded-pill me-1 mb-1";
    }

    let textoBotaoDestino = "+ Guardar destino";
    let corBotaoDestino = "btn btn-outline-azul btn-sm w-100 mt-2";

    if (props.criadoPeloUser === true) {
        textoBotaoDestino = "Remover dos Meus";
        corBotaoDestino = "btn btn-light text-muted border btn-sm rounded-pill w-100 mt-2";
    }

    let zonaNota = <div className="caixa-nota mb-3">{props.nota}</div>;

    if (aEditar === true) {
        zonaNota = (
            <div className="mb-3" onClick={function (event) { event.stopPropagation(); }}>
                <input
                    type="text"
                    className="form-control form-control-sm mb-2"
                    value={textoNota}
                    onChange={mudarTextoNota}
                />
                <button className="btn btn-success btn-sm rounded-pill me-1" onClick={guardarEdicao}>
                    Guardar
                </button>
                <button
                    className="btn btn-secondary btn-sm rounded-pill"
                    onClick={function (event) {
                        event.stopPropagation();
                        setAEditar(false);
                    }}
                >
                    Cancelar
                </button>
            </div>
        );
    }

    return (
        <div className="col-md-3 mb-4">
            <div className="card cartao-destino cartao-clicavel h-100" onClick={clicarCartao}>
                <div className="position-relative">
                    <img
                        src={props.img}
                        className="card-img-top border-bottom"
                        alt={props.pais}
                        style={{ height: "155px", objectFit: "cover" }}
                    />
                    <span
                        className={corEtiqueta + " position-absolute top-0 end-0 m-2"}
                        style={estiloEtiqueta}
                    >
                        {textoEtiqueta}
                    </span>
                </div>

                <div className="card-body d-flex flex-column justify-content-between">
                    <div>
                        <h5 className="card-title fw-bold mb-1" style={{ color: "#0f172a" }}>{props.pais}</h5>
                        <p className="text-muted small mb-2">Capital: {props.capital}</p>
                        {zonaNota}
                    </div>

                    <div>
                        <div>
                            <button className={corBotaoVisitado} onClick={clicarVisitado}>
                                {textoBotaoVisitado}
                            </button>

                            <button
                                className="btn btn-outline-primary btn-sm rounded-pill me-1 mb-1"
                                onClick={function (event) {
                                    event.stopPropagation();
                                    setAEditar(true);
                                }}
                            >
                                Editar
                            </button>

                            <button
                                className="btn btn-outline-danger btn-sm rounded-pill mb-1"
                                onClick={clicarApagar}
                            >
                                Apagar
                            </button>
                        </div>

                        <button className={corBotaoDestino} onClick={clicarMeuDestino}>
                            {textoBotaoDestino}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}