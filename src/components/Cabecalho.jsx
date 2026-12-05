import { useState, useEffect } from "react";

export default function Cabecalho(props) {
  const [fezScroll, setFezScroll] = useState(false);

  useEffect(function () {
    function verificarScroll() {
      if (window.scrollY > 80) {
        setFezScroll(true);
      } else {
        setFezScroll(false);
      }
    }

    window.addEventListener("scroll", verificarScroll);
    return function () {
      window.removeEventListener("scroll", verificarScroll);
    };
  }, []);

  const modoHero = props.paginaAtiva === "explorar" && fezScroll === false;

  if (modoHero === true) {
    return (
      <div className="navbar-transparente py-3">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <span className="marca-hero">
              Bucke<span className="marca-letra-t">T</span>rip
            </span>

            <nav className="menu-capsula-hero">
              <button
                className="btn-menu-ativo"
                onClick={function () { props.aoMudarPagina("explorar"); }}
              >
                Explorar
              </button>

              <button
                className="btn-menu-hero"
                onClick={function () { props.aoMudarPagina("meus_destinos"); }}
              >
                Os Meus Destinos
              </button>

              <button
                className="btn-menu-hero"
                onClick={function () { props.aoMudarPagina("sobre"); }}
              >
                Sobre Países
              </button>
            </nav>
          </div>
        </div>
      </div>
    );
  }

  let classeExplorar = "btn-menu";
  let classeMeusDestinos = "btn-menu";
  let classeSobre = "btn-menu";

  if (props.paginaAtiva === "explorar") {
    classeExplorar = "btn-menu-ativo";
  }
  if (props.paginaAtiva === "meus_destinos") {
    classeMeusDestinos = "btn-menu-ativo";
  }
  if (props.paginaAtiva === "sobre") {
    classeSobre = "btn-menu-ativo";
  }

  return (
    <div className="navbar-moderna py-3">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="marca-bucketrip">
              Bucke<span className="marca-letra-t">T</span>rip
            </span>
            <span className="text-muted ms-3 d-none d-md-inline" style={{ fontSize: "0.9rem" }}>
              Descobre novos destinos!
            </span>
          </div>

          <nav className="menu-capsula">
            <button
              className={classeExplorar}
              onClick={function () { props.aoMudarPagina("explorar"); }}
            >
              Explorar
            </button>

            <button
              className={classeMeusDestinos}
              onClick={function () { props.aoMudarPagina("meus_destinos"); }}
            >
              Os Meus Destinos
            </button>

            <button
              className={classeSobre}
              onClick={function () { props.aoMudarPagina("sobre"); }}
            >
              Sobre Países
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}