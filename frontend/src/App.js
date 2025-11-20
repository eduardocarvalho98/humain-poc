import React, { useEffect, useState } from "react";

const API_BASE = "http://127.0.0.1:8000";

function App() {
  const [candidatos, setCandidatos] = useState([]);
  const [sensores, setSensores] = useState(null);
  const [checkinTexto, setCheckinTexto] = useState("");
  const [checkinResultado, setCheckinResultado] = useState(null);
  const [loadingCheckin, setLoadingCheckin] = useState(false);

  // Busca candidatos e sensores ao carregar a página
  useEffect(() => {
    fetch(`${API_BASE}/candidatos`)
      .then((res) => res.json())
      .then(setCandidatos)
      .catch((err) => console.error("Erro candidatos:", err));

    fetch(`${API_BASE}/sensores`)
      .then((res) => res.json())
      .then(setSensores)
      .catch((err) => console.error("Erro sensores:", err));
  }, []);

  const handleCheckin = async (e) => {
    e.preventDefault();
    if (!checkinTexto.trim()) return;

    setLoadingCheckin(true);
    setCheckinResultado(null);

    try {
      const resp = await fetch(`${API_BASE}/checkin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ texto: checkinTexto }),
      });

      const data = await resp.json();
      setCheckinResultado(data);
    } catch (error) {
      console.error("Erro no check-in:", error);
      setCheckinResultado({ erro: "Falha ao enviar check-in" });
    } finally {
      setLoadingCheckin(false);
    }
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px", maxWidth: 900, margin: "0 auto" }}>
      <h1>HUM.AIN – Painel Demo</h1>

      {/* Bloco 1 – Check-in de humor */}
      <section
        style={{
          border: "1px solid #ccc",
          borderRadius: 8,
          padding: 16,
          marginBottom: 20,
        }}
      >
        <h2>Check-in de Humor do Colaborador</h2>
        <form onSubmit={handleCheckin}>
          <textarea
            rows={3}
            style={{ width: "100%", marginBottom: 8 }}
            placeholder="Como você está se sentindo hoje?"
            value={checkinTexto}
            onChange={(e) => setCheckinTexto(e.target.value)}
          />
          <button type="submit" disabled={loadingCheckin}>
            {loadingCheckin ? "Enviando..." : "Enviar check-in"}
          </button>
        </form>

        {checkinResultado && (
          <div style={{ marginTop: 10 }}>
            {checkinResultado.erro ? (
              <p style={{ color: "red" }}>{checkinResultado.erro}</p>
            ) : (
              <>
                <p>
                  <strong>Texto analisado:</strong> {checkinResultado.texto}
                </p>
                <p>
                  <strong>Sentimento classificado:</strong>{" "}
                  {checkinResultado.sentimento}
                </p>
              </>
            )}
          </div>
        )}
      </section>

      {/* Bloco 2 – Lista de candidatos */}
      <section
        style={{
          border: "1px solid #ccc",
          borderRadius: 8,
          padding: 16,
          marginBottom: 20,
        }}
      >
        <h2>Recrutamento – Candidatos e Scores</h2>
        {candidatos.length === 0 ? (
          <p>Nenhum candidato carregado.</p>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 14,
            }}
          >
            <thead>
              <tr>
                <th style={{ borderBottom: "1px solid #ddd", textAlign: "left", padding: 4 }}>
                  Nome
                </th>
                <th style={{ borderBottom: "1px solid #ddd", textAlign: "right", padding: 4 }}>
                  Técnica
                </th>
                <th style={{ borderBottom: "1px solid " + "#ddd", textAlign: "right", padding: 4 }}>
                  Soft Skill
                </th>
                <th style={{ borderBottom: "1px solid " + "#ddd", textAlign: "right", padding: 4 }}>
                  Experiência
                </th>
                <th style={{ borderBottom: "1px solid " + "#ddd", textAlign: "right", padding: 4 }}>
                  Score Final
                </th>
              </tr>
            </thead>
            <tbody>
              {candidatos.map((c, idx) => (
                <tr key={idx}>
                  <td style={{ borderBottom: "1px solid #f0f0f0", padding: 4 }}>
                    {c.nome}
                  </td>
                  <td style={{ borderBottom: "1px solid #f0f0f0", padding: 4, textAlign: "right" }}>
                    {c.nota_tecnica}
                  </td>
                  <td style={{ borderBottom: "1px solid #f0f0f0", padding: 4, textAlign: "right" }}>
                    {c.nota_soft_skill}
                  </td>
                  <td style={{ borderBottom: "1px solid #f0f0f0", padding: 4, textAlign: "right" }}>
                    {c.nota_experiencia}
                  </td>
                  <td style={{ borderBottom: "1px solid #f0f0f0", padding: 4, textAlign: "right" }}>
                    {c.score_final}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Bloco 3 – Sensores / ambiente */}
      <section
        style={{
          border: "1px solid #ccc",
          borderRadius: 8,
          padding: 16,
          marginBottom: 20,
        }}
      >
        <h2>Ambiente Físico – Sensores</h2>
        {!sensores ? (
          <p>Nenhuma leitura de sensores carregada.</p>
        ) : (
          <div>
            <p>
              <strong>Última leitura:</strong> {sensores.timestamp}
            </p>
            <p>
              <strong>Temperatura:</strong> {sensores.temperatura_c} ºC
            </p>
            <p>
              <strong>Ruído:</strong> {sensores.ruido_db} dB
            </p>
            <p>
              <strong>Ocupação:</strong> {sensores.ocupacao_pessoas} pessoas
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
