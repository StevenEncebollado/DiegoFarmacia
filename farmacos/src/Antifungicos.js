


import React, { useState } from "react";
import antifungicosData from "./antifungicosData";

const farmacosBarra = [
  "Anidulafungina (Equinocandina)",
  "Caspofungina (Equinocandina)",
  "Micafungina (Equinocandina)",
  "Nistatina (Polieno)",
  "Anfotericina B (Polieno)",
  "Imidazoles (Ketoconazol, Miconazol)",
  "Triazoles",
  "Terbinafina (Alilamina)",
  "Flucitosina (Antimetabolito)",
  "Griseofulvina",
];

const filtroFarmacos = (nombre) => {
  if (nombre.startsWith("Imidazoles")) return antifungicosData.filter(f => f.nombre.startsWith("Imidazoles")).map(f => f.nombre);
  if (nombre.startsWith("Triazoles")) return antifungicosData.filter(f => f.nombre.startsWith("Triazoles")).map(f => f.nombre);
  return [nombre];
};

const intro = `Los antifúngicos son medicamentos utilizados para tratar infecciones causadas por hongos. Su mecanismo de acción se basa en interferir con componentes esenciales de la célula fúngica, como la membrana o la pared celular, o inhibir la síntesis de ácidos nucleicos. Los principales mecanismos incluyen: inhibición de la síntesis de ergosterol, alteración de la membrana celular, inhibición de la síntesis de la pared celular y bloqueo de la síntesis de ADN/ARN. La elección del antifúngico depende del tipo de hongo, la localización de la infección y la gravedad clínica.`;

const Antifungicos = () => {
  const [filtro, setFiltro] = useState(null);
  const [darkMode, setDarkMode] = useState(true); // Modo oscuro por defecto

  let farmacosFiltrados = [];
  if (filtro) {
    const nombres = filtroFarmacos(filtro);
  farmacosFiltrados = antifungicosData.filter(f => nombres.includes(f.nombre));
  }

  return (
  <div className={darkMode ? 'dark-neon-bg text-light' : 'light-neon-bg text-dark'} style={{ minHeight: '100vh', background: darkMode ? 'radial-gradient(ellipse at top right, #2d0036 0%, #0a0613 100%)' : 'radial-gradient(ellipse at top right, #e0f7fa 0%, #e3f0ff 100%)' }}>
      <nav className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark' : 'navbar-light'} px-4`} style={{background: darkMode ? 'rgba(20,10,30,0.95)' : 'rgba(255,255,255,0.95)', borderBottom: darkMode ? '1.5px solid #3a185a' : '1.5px solid #90caf9', boxShadow: darkMode ? undefined : '0 2px 16px #90caf955'}}>
        <a className="navbar-brand fw-bold" style={{color: darkMode ? '#e879f9' : '#1976d2', fontSize: '1.7rem', letterSpacing: '1px', textShadow: darkMode ? '0 0 8px #e879f9' : '0 0 8px #90caf9'}} href="#">Antifúngicos</a>
        <div className="ms-auto d-flex align-items-center gap-2">
          <button className={`btn btn-${darkMode ? 'light' : 'dark'} px-3 py-1 rounded-pill fw-bold`} onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? 'Modo Claro' : 'Modo Oscuro'}
          </button>
        </div>
      </nav>
      <header className="py-5 mb-4" style={{ background: 'transparent' }}>
        <div className="container text-center">
          <div className="d-flex align-items-center justify-content-center mb-3" style={{gap: '1rem'}}>
            <svg width="60" height="60" fill="none" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30" fill={darkMode ? '#a21caf' : '#90caf9'} /><text x="50%" y="58%" textAnchor="middle" fontSize="2.5rem" fontWeight="bold" fill="#fff">🦠</text></svg>
            <span className="fw-bold" style={{fontSize: '2.7rem', color: darkMode ? '#fff' : '#1976d2', letterSpacing: '1px', textShadow: darkMode ? '0 0 16px #e879f9' : '0 0 8px #90caf9'}}>Antifúngicos</span>
          </div>
          <h2 className="fw-bold mb-2" style={{color: darkMode ? '#e879f9' : '#1976d2', fontSize: '1.5rem', textShadow: darkMode ? '0 0 8px #a21caf' : '0 0 8px #90caf9'}}>Mecanismos de Acción y Espectro</h2>
        </div>
      </header>
      <main className="container-fluid position-relative" style={{paddingLeft: '220px'}}>
        {/* Barra lateral de fármacos */}
  <aside className="sidebar-farmacos position-fixed top-0 start-0 h-100 d-flex flex-column align-items-center px-2" style={{width: '220px', zIndex: 1000, paddingTop: '80px'}}>
            {/* Eliminado el título duplicado de la barra lateral */}
          <div className="sidebar-btns d-flex flex-column gap-2 w-100">
            {farmacosBarra.map((nombre) => (
              <button
                key={nombre}
                className={`sidebar-btn ${filtro === nombre ? (darkMode ? 'active-dark' : 'active-light') : ''}`}
                style={{
                  fontWeight: 600,
                  fontSize: '1.01rem',
                  border: 'none',
                  outline: 'none',
                  borderRadius: '1.5rem',
                  padding: '0.65rem 1.1rem',
                  margin: '0 0.2rem',
                  background: filtro === nombre ? (darkMode ? 'rgba(233,121,249,0.13)' : 'rgba(25,118,210,0.13)') : 'transparent',
                  color: filtro === nombre ? (darkMode ? '#e879f9' : '#1976d2') : (darkMode ? '#e0e7ef' : '#222'),
                  boxShadow: filtro === nombre ? (darkMode ? '0 0 12px #e879f9, 0 0 0 2px #e879f9' : '0 0 12px #90caf9, 0 0 0 2px #1976d2') : 'none',
                  transition: 'all 0.18s',
                  cursor: 'pointer',
                  fontFamily: 'Poppins, Segoe UI, Arial, sans-serif',
                  letterSpacing: '0.5px',
                  borderLeft: filtro === nombre ? (darkMode ? '4px solid #e879f9' : '4px solid #1976d2') : '4px solid transparent',
                  borderRight: filtro === nombre ? (darkMode ? '4px solid #e879f9' : '4px solid #1976d2') : '4px solid transparent',
                }}
                onClick={() => setFiltro(nombre)}
                onMouseOver={e => e.currentTarget.style.background = darkMode ? 'rgba(233,121,249,0.09)' : 'rgba(25,118,210,0.09)'}
                onMouseOut={e => e.currentTarget.style.background = filtro === nombre ? (darkMode ? 'rgba(233,121,249,0.13)' : 'rgba(25,118,210,0.13)') : 'transparent'}
              >
                {nombre}
              </button>
            ))}
          </div>
        </aside>
        {!filtro && (
          <div className="row justify-content-center mb-4">
            <div className="col-lg-8">
              <div className={`card shadow border-0 rounded-4 ${darkMode ? 'bg-dark text-light' : ''}`} style={{background: darkMode ? 'rgba(30,10,40,0.95)' : '#fafdff', boxShadow: darkMode ? '0 0 24px #a21caf55' : '0 0 24px #90caf955', border: darkMode ? undefined : '1.5px solid #90caf9'}}>
                <div className="card-body text-center p-4">
                  <h3 className="fw-bold mb-3" style={{color: darkMode ? '#e879f9' : '#1976d2', textShadow: darkMode ? '0 0 8px #e879f9' : '0 0 8px #90caf9'}}>¿Qué son los mecanismos de acción de los antifúngicos?</h3>
                  <p className="lead" style={{color: darkMode ? '#e0e7ef' : '#1976d2', fontSize: '1.15rem'}}>{intro}</p>
                </div>
              </div>
            </div>
          </div>
        )}
        <div className="row g-4 justify-content-center">
          {farmacosFiltrados.length > 0 && farmacosFiltrados.map((f, idx) => (
            <div className="col-md-6 col-lg-4" key={idx}>
              <div className={`card h-100 shadow-lg border-0 rounded-4 ${darkMode ? 'bg-dark text-light' : ''}`} style={{background: darkMode ? 'rgba(30,10,40,0.95)' : '#fafdff', boxShadow: darkMode ? '0 0 24px #a21caf55' : '0 0 24px #90caf955', border: darkMode ? '1.5px solid #e879f9' : '1.5px solid #90caf9'}}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center justify-content-center mb-2">
                    <svg width="38" height="38" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill={darkMode ? '#e879f9' : '#1976d2'} /><text x="50%" y="58%" textAnchor="middle" fontSize="1.5rem" fontWeight="bold" fill="#fff">💊</text></svg>
                  </div>
                  <h5 className="card-title fw-bold mb-2 text-center" style={{color: darkMode ? '#e879f9' : '#1976d2', fontSize: '1.18rem', textShadow: darkMode ? '0 0 8px #e879f9' : '0 0 8px #90caf9'}}>{f.nombre}</h5>
                  {f.clase && <div className="text-center mb-2"><span className={`badge rounded-pill ${darkMode ? 'bg-neon' : 'bg-neon-blue'}`} style={{fontSize: '1rem', background: darkMode ? '#e879f9' : '#90caf9', color: darkMode ? '#1a002b' : '#1976d2', boxShadow: '0 0 8px #90caf9'}}>{f.clase}</span></div>}
                  <ul className="list-unstyled mb-0" style={{fontSize: '1.01rem'}}>
                    <li className="mb-2"><strong>Mecanismo:</strong> <span>{f.mecanismo}</span></li>
                    {f.adme && <li className="mb-2"><strong>ADME:</strong><br /><span style={{whiteSpace: 'pre-line'}}>{f.adme}</span></li>}
                    {f.celulasDiana && <li className="mb-2"><strong>Células diana:</strong> <span>{f.celulasDiana}</span></li>}
                    <li className="mb-2"><strong>Espectro:</strong> <span>{f.espectro}</span></li>
                    {f.farmacodinamica && <li className="mb-2"><strong>Farmacodinamia:</strong> <span>{f.farmacodinamica}</span></li>}
                    {f.embarazo && <li className="mb-2"><strong>Embarazo:</strong> <span>{f.embarazo}</span></li>}
                    {f.usos && <li className="mb-2"><strong>Usos:</strong> <span>{f.usos}</span></li>}
                    {f.efectosAdversos && <li className="mb-2"><strong>Efectos adversos:</strong> <span>{f.efectosAdversos}</span></li>}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <style>{`
        .dark-neon-bg, .light-neon-bg {
          font-family: 'Poppins', 'Segoe UI', Arial, sans-serif;
        }
        /* Mario Kart Light Mode */
        .light-neon-bg, .light-neon-bg .sidebar-farmacos, .light-neon-bg main, .light-neon-bg .container-fluid {
          background: #4fc3f7 !important; /* Azul Mario Kart sólido */
        }
        .light-neon-bg .sidebar-farmacos {
          background: #eafcfc !important;
          border-right: 4px solid #ffe600;
          box-shadow: none;
        }
        .sidebar-title {
          color: #e74c3c !important;
          text-shadow: none;
        }
        .light-neon-bg .sidebar-title {
          color: #e74c3c !important;
          text-shadow: none;
        }
        .sidebar-btns {
          width: 100%;
        }
        .sidebar-btn {
          width: 100%;
          margin-bottom: 0.2rem;
          background: transparent;
          border: none;
          outline: none;
          color: #222;
          font-size: 1.01rem;
          font-weight: 600;
          border-radius: 1.5rem;
          padding: 0.65rem 1.1rem;
          letter-spacing: 0.5px;
          font-family: 'Poppins', 'Segoe UI', Arial, sans-serif;
          transition: all 0.18s;
          cursor: pointer;
          margin-left: 0.1rem;
          margin-right: 0.1rem;
          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          box-shadow: none;
        }
        .light-neon-bg .sidebar-btn:hover, .light-neon-bg .sidebar-btn:focus {
          background: #ffe600;
          color: #e74c3c;
        }
        .sidebar-btn.active-light {
          background: #ffe600;
          color: #e74c3c;
          border-left: 4px solid #27ae60;
          border-right: 4px solid #3498db;
        }
        .light-neon-bg .card {
          background: #fffbe0 !important;
          border: 2px solid #ffe600 !important;
          box-shadow: none;
        }
        .light-neon-bg .card-title {
          color: #1976d2 !important;
          text-shadow: none;
        }
        .light-neon-bg .badge {
          background: #27ae60 !important;
          color: #fff !important;
          box-shadow: none;
        }
        .light-neon-bg .navbar {
          background: #4fc3f7 !important;
          border-bottom: 2px solid #ffe600 !important;
        }
        .light-neon-bg .btn-dark {
          background: #e74c3c !important;
          color: #fff !important;
          border: 2px solid #ffe600 !important;
          box-shadow: none;
        }
        .light-neon-bg .btn-dark:hover {
          background: #ffe600 !important;
          color: #e74c3c !important;
        }
        .light-neon-bg .list-unstyled strong {
          color: #1976d2;
        }
        .light-neon-bg .list-unstyled span {
          color: #222;
        }
        .sidebar-title {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: 1px;
          text-shadow: 0 0 8px #ffe600, 0 0 2px #fff, 0 0 12px #00c3ff;
          color: #ff004c !important;
        }
        .light-neon-bg .sidebar-title {
          text-shadow: 0 0 8px #ffe600, 0 0 2px #fff, 0 0 12px #00c3ff;
          color: #ff004c !important;
        }
        .sidebar-btns {
          width: 100%;
        }
        .sidebar-btn {
          width: 100%;
          margin-bottom: 0.2rem;
          background: transparent;
          border: none;
          outline: none;
          color: #222;
          font-size: 1.01rem;
          font-weight: 600;
          border-radius: 1.5rem;
          padding: 0.65rem 1.1rem;
          letter-spacing: 0.5px;
          font-family: 'Poppins', 'Segoe UI', Arial, sans-serif;
          transition: all 0.18s;
          cursor: pointer;
          margin-left: 0.1rem;
          margin-right: 0.1rem;
          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          box-shadow: none;
        }
        .light-neon-bg .sidebar-btn:hover, .light-neon-bg .sidebar-btn:focus {
          background: linear-gradient(90deg, #ffe600 60%, #00c3ff 100%);
          color: #fff;
          box-shadow: 0 0 8px #ffe600, 0 0 8px #00c3ff;
        }
        .sidebar-btn.active-light {
          background: linear-gradient(90deg, #ff004c 0%, #ffe600 50%, #00c3ff 100%);
          color: #fff;
          border-left: 4px solid #00ff85;
          border-right: 4px solid #004cff;
          box-shadow: 0 0 16px #ffe600, 0 0 0 2px #00c3ff;
        }
        .light-neon-bg .card {
          background: linear-gradient(120deg, #fffbe0 60%, #ffe600 100%) !important;
          border: 2px solid #00c3ff !important;
          box-shadow: 0 0 16px #ffe60055, 0 0 8px #00c3ff33;
        }
        .light-neon-bg .card-title {
          color: #ff004c !important;
          text-shadow: 0 0 8px #ffe600, 0 0 2px #fff, 0 0 12px #00c3ff;
        }
        .light-neon-bg .badge {
          background: linear-gradient(90deg, #00ff85 0%, #004cff 100%) !important;
          color: #fff !important;
          box-shadow: 0 0 8px #00ff85, 0 0 8px #004cff;
        }
        .light-neon-bg .navbar {
          background: linear-gradient(90deg, #00c3ff 60%, #ffe600 100%) !important;
          border-bottom: 2px solid #ff004c !important;
        }
        .light-neon-bg .btn-dark {
          background: #ff004c !important;
          color: #fff !important;
          border: 2px solid #ffe600 !important;
          box-shadow: 0 0 8px #ff004c, 0 0 8px #ffe600;
        }
        .light-neon-bg .btn-dark:hover {
          background: #ffe600 !important;
          color: #ff004c !important;
        }
        .light-neon-bg .list-unstyled strong {
          color: #00c3ff;
        }
        .light-neon-bg .list-unstyled span {
          color: #222;
        }
        @media (max-width: 991px) {
          .sidebar-farmacos {
            position: static !important;
            width: 100% !important;
            min-width: unset !important;
            max-width: unset !important;
            flex-direction: row !important;
            border-right: none !important;
            border-bottom: 4px solid #ff004c;
            background: #ffe600;
            justify-content: center;
            align-items: center;
            padding: 0.5rem 0 0.5rem 0;
            margin-bottom: 1.5rem;
            border-radius: 0 0 18px 18px;
            box-shadow: 0 2px 24px 0 #ffe600aa;
          }
          .light-neon-bg .sidebar-farmacos {
            background: #fffbe0;
            border-bottom: 4px solid #ff004c;
            border-right: none;
            box-shadow: 0 2px 24px 0 #ffe600aa;
          }
          .sidebar-title {
            margin-bottom: 0.5rem;
          }
        }
        .light-neon-bg .sidebar-farmacos {
          background: linear-gradient(160deg, #fffbe0 0%, #7ed6ff 100%);
          border-right: 3px solid #ffcc00;
          box-shadow: 2px 0 24px 0 #ffcc00aa;
        }
        .sidebar-title {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: 1px;
          text-shadow: 0 0 8px #ffcc00, 0 0 2px #fff;
          color: #e74c3c !important;
        }
        .light-neon-bg .sidebar-title {
          text-shadow: 0 0 8px #ffcc00, 0 0 2px #fff;
          color: #e74c3c !important;
        }
        .sidebar-btns {
          width: 100%;
        }
        .sidebar-btn {
          width: 100%;
          margin-bottom: 0.2rem;
          background: transparent;
          border: none;
          outline: none;
          color: #222;
          font-size: 1.01rem;
          font-weight: 600;
          border-radius: 1.5rem;
          padding: 0.65rem 1.1rem;
          letter-spacing: 0.5px;
          font-family: 'Poppins', 'Segoe UI', Arial, sans-serif;
          transition: all 0.18s;
          cursor: pointer;
          margin-left: 0.1rem;
          margin-right: 0.1rem;
          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          box-shadow: none;
        }
        .light-neon-bg .sidebar-btn:hover, .light-neon-bg .sidebar-btn:focus {
          background: #ffcc00;
          color: #fff;
          box-shadow: 0 0 8px #ffcc00, 0 0 8px #27ae60;
        }
        .sidebar-btn.active-light {
          background: linear-gradient(90deg, #ffcc00 60%, #27ae60 100%);
          color: #fff;
          border-left: 4px solid #e74c3c;
          border-right: 4px solid #3498db;
          box-shadow: 0 0 16px #ffcc00, 0 0 0 2px #27ae60;
        }
        .light-neon-bg .card {
          background: #fffbe0 !important;
          border: 2px solid #ffcc00 !important;
          box-shadow: 0 0 16px #ffcc0055, 0 0 8px #27ae6033;
        }
        .light-neon-bg .card-title {
          color: #e74c3c !important;
          text-shadow: 0 0 8px #ffcc00, 0 0 2px #fff;
        }
        .light-neon-bg .badge {
          background: linear-gradient(90deg, #27ae60 60%, #3498db 100%) !important;
          color: #fff !important;
          box-shadow: 0 0 8px #27ae60, 0 0 8px #3498db;
        }
        .light-neon-bg .navbar {
          background: linear-gradient(90deg, #7ed6ff 60%, #fffbe0 100%) !important;
          border-bottom: 2px solid #ffcc00 !important;
        }
        .light-neon-bg .btn-dark {
          background: #e74c3c !important;
          color: #fff !important;
          border: 2px solid #ffcc00 !important;
          box-shadow: 0 0 8px #e74c3c, 0 0 8px #ffcc00;
        }
        .light-neon-bg .btn-dark:hover {
          background: #ffcc00 !important;
          color: #e74c3c !important;
        }
        .light-neon-bg .list-unstyled strong {
          color: #e67e22;
        }
        .light-neon-bg .list-unstyled span {
          color: #222;
        }
        @media (max-width: 991px) {
          .sidebar-farmacos {
            position: static !important;
            width: 100% !important;
            min-width: unset !important;
            max-width: unset !important;
            flex-direction: row !important;
            border-right: none !important;
            border-bottom: 3px solid #ffcc00;
            background: #7ed6ff;
            justify-content: center;
            align-items: center;
            padding: 0.5rem 0 0.5rem 0;
            margin-bottom: 1.5rem;
            border-radius: 0 0 18px 18px;
            box-shadow: 0 2px 24px 0 #ffcc00aa;
          }
          .light-neon-bg .sidebar-farmacos {
            background: #fffbe0;
            border-bottom: 3px solid #ffcc00;
            border-right: none;
            box-shadow: 0 2px 24px 0 #ffcc00aa;
          }
          .sidebar-title {
            margin-bottom: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Antifungicos;
