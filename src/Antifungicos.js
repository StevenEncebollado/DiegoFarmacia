import React from "react";
import { antifungicos as antifungicosData } from "./antifungicosData";
import "./Antifungicos.css";

const Antifungicos = () => {
  return (
    <div className="antifungicos-container">
      <h1 className="main-title">Antifúngicos: Mecanismos de Acción y Espectro</h1>
      {/* Paleta de verdes/amarillos para TODO el modo claro */}
      {(() => {
        const lightPalette = [
          '#B2FA6E', // verde claro
          '#6EFA96', // verde menta
          '#77FA6E', // verde
          '#ECFA6E', // amarillo verdoso
          '#6EFAC5', // aqua verde
          '#0FFA00', // verde neón
        ];
        // Helper para rotar colores
        const getColor = (i) => lightPalette[i % lightPalette.length];
        // Fondo general
        document.body.style.background = '#B2FA6E';
        return (
          <div className="antifungicos-container" style={{ background: '#B2FA6E', minHeight: '100vh' }}>
            <h1 className="main-title" style={{ color: '#0FFA00', textShadow: '0 0 8px #6EFA96' }}>Antifúngicos: Mecanismos de Acción y Espectro</h1>
            <div style={{ maxWidth: 600, margin: '0 auto' }}>
              {antifungicosData.map((f, idx) => {
                // Helper para eliminar t½ de ADME
                const cleanAdme = (adme) => adme ? adme.replace(/\nt½:.*?(\n|$)/g, '\n').replace(/^t½:.*?(\n|$)/gm, '') : '';
                return (
                  <div
                    className="card"
                    key={idx}
                    style={{
                      background: getColor(idx),
                      borderLeft: `8px solid ${getColor(idx + 1)}`,
                      boxShadow: `0 4px 24px ${getColor(idx + 2)}55`,
                      margin: '32px 0',
                      padding: 0,
                    }}
                  >
                    {/* Título y clase */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginBottom: 8, marginTop: 16 }}>
                      <span style={{ fontSize: 28, marginRight: 6 }}>💊</span>
                      <h2 className="nombre" style={{ color: '#c0392b', fontWeight: 800, fontSize: 20, margin: 0 }}>{f.nombre} {f.clase && <span style={{ color: '#8e44ad', fontWeight: 700, fontSize: 18 }}>({f.clase})</span>}</h2>
                    </div>
                    <div className="info" style={{ background: '#fffde7', borderRadius: 10, boxShadow: `0 1px 6px #6EFA96`, padding: 12, margin: 16 }}>
                      {/* Mecanismo */}
                      <div style={{ marginBottom: 6 }}>
                        <span style={{ color: '#e67e22', fontWeight: 700 }}>Mecanismo:</span> <span style={{ color: '#222' }}>{f.mecanismo}</span>
                      </div>
                      {/* ADME */}
                      {f.adme && (
                        <div style={{ marginBottom: 6 }}>
                          <span style={{ color: '#d35400', fontWeight: 700 }}>ADME:</span>
                          <div style={{ color: '#222', whiteSpace: 'pre-line', marginLeft: 8 }}>{cleanAdme(f.adme)}</div>
                        </div>
                      )}
                      {/* Células diana */}
                      {f.celulasDiana && (
                        <div style={{ marginBottom: 6 }}>
                          <span style={{ color: '#e17055', fontWeight: 700 }}>Células diana:</span> <span style={{ color: '#222' }}>{f.celulasDiana}</span>
                        </div>
                      )}
                      {/* Espectro */}
                      <div style={{ marginBottom: 6 }}>
                        <span style={{ color: '#2980b9', fontWeight: 700 }}>Espectro:</span> <span style={{ color: '#222' }}>{f.espectro}</span>
                      </div>
                      {/* Farmacodinamia */}
                      {f.farmacodinamica && (
                        <div style={{ marginBottom: 6 }}>
                          <span style={{ color: '#b9770e', fontWeight: 700 }}>Farmacodinamia:</span> <span style={{ color: '#222' }}>{f.farmacodinamica}</span>
                        </div>
                      )}
                      {/* Embarazo */}
                      {f.embarazo && (
                        <div style={{ marginBottom: 6 }}>
                          <span style={{ color: '#16a085', fontWeight: 700 }}>Embarazo:</span> <span style={{ color: '#222' }}>{f.embarazo}</span>
                        </div>
                      )}
                      {/* Usos */}
                      {f.usos && (
                        <div style={{ marginBottom: 6 }}>
                          <span style={{ color: '#8e44ad', fontWeight: 700 }}>Usos:</span> <span style={{ color: '#222' }}>{f.usos}</span>
                        </div>
                      )}
                      {/* Efectos adversos */}
                      {f.efectosAdversos && (
                        <div style={{ marginBottom: 0 }}>
                          <span style={{ color: '#e74c3c', fontWeight: 700 }}>Efectos adversos:</span> <span style={{ color: '#222' }}>{f.efectosAdversos}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}
    </div>
  );
};

export default Antifungicos;
