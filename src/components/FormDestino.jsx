import { useState } from "react";

export default function FormDestino(props) {
    const [pais, setPais] = useState("");
    const [capital, setCapital] = useState("");
    const [nota, setNota] = useState("");

    function mudarPais(event) {
        setPais(event.target.value);
    }

    function mudarCapital(event) {
        setCapital(event.target.value);
    }

    function mudarNota(event) {
        setNota(event.target.value);
    }

    function submeterFormulario(event) {
        event.preventDefault();

        if (pais === "" || capital === "") {
            alert("Preenche o País e a Capital.");
            return;
        }

        // verifica se o país já está nos destinos
        for (let i = 0; i < props.dados.length; i++) {
            if (props.dados[i].pais.toLowerCase() === pais.trim().toLowerCase() && props.dados[i].criadoPeloUser === true) {
                alert("Esse país já está nos teus destinos!");
                return;
            }
        }

        let notaFinal = nota.trim();
        if (notaFinal === "") {
            const resposta = prompt("Esqueceste-te da nota! Queres escrever uma nota de viagem para " + pais + "? (Opcional)");
            if (resposta !== null && resposta.trim() !== "") {
                notaFinal = resposta.trim();
            } else {
                notaFinal = "Sem notas.";
            }
        }

        const imagemDefault = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400";

        fetch("https://countriesnow.space/api/v0.1/countries/capital")
            .then(function (response) {
                return response.json();
            })
            .then(function (resultado) {
                let urlFinal = imagemDefault;

                const encontrado = resultado.data.find(function (item) {
                    const mesmoPais = item.name.toLowerCase() === pais.trim().toLowerCase();
                    const mesmaCapital = item.capital.toLowerCase() === capital.trim().toLowerCase();
                    return (mesmoPais || mesmaCapital) && item.iso2 !== "";
                });

                if (encontrado) {
                    urlFinal = "https://flagcdn.com/w320/" + encontrado.iso2.toLowerCase() + ".png";
                }

                const novoDestino = {
                    id: Date.now(),
                    pais: pais,
                    capital: capital,
                    img: urlFinal,
                    nota: notaFinal,
                    visitado: false,
                    criadoPeloUser: true
                };

                props.aoAdicionarDestino(novoDestino);
                setPais("");
                setCapital("");
                setNota("");
            })
            .catch(function () {
                const novoDestino = {
                    id: Date.now(),
                    pais: pais,
                    capital: capital,
                    img: imagemDefault,
                    nota: notaFinal,
                    visitado: false,
                    criadoPeloUser: true
                };

                props.aoAdicionarDestino(novoDestino);
                setPais("");
                setCapital("");
                setNota("");
            });
    }

    return (
        <div className="col-md-3 mb-4">
            <div className="card cartao-formulario h-100">
                <div className="card-body d-flex flex-column justify-content-between">
                    <div>
                        <h5 className="card-title fw-bold mb-3">Adicionar Destino</h5>

                        <form id="form-novo-destino" onSubmit={submeterFormulario}>
                            <div className="mb-2">
                                <label className="form-label small mb-1">País</label>
                                <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Ex: Japão"
                                    value={pais}
                                    onChange={mudarPais}
                                />
                            </div>

                            <div className="mb-2">
                                <label className="form-label small mb-1">Capital</label>
                                <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Ex: Tóquio"
                                    value={capital}
                                    onChange={mudarCapital}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label small mb-1">Nota de viagem</label>
                                <input
                                    type="text"
                                    className="form-control form-control-sm"
                                    placeholder="Ex: Ir no verão"
                                    value={nota}
                                    onChange={mudarNota}
                                />
                            </div>
                        </form>
                    </div>

                    <button type="submit" form="form-novo-destino" className="btn btn-amarelo w-100 py-2">
                        + Adicionar destino
                    </button>
                </div>
            </div>
        </div>
    );
}