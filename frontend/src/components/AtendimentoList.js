import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { atendimentoService } from '../services/api';

function AtendimentoList() {
  const [atendimentos, setAtendimentos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { carregar(); }, []);

  const carregar = async () => {
    try {
      const resp = await atendimentoService.listar();
      setAtendimentos(resp.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const deletar = async (id) => {
    if (!window.confirm('Deseja excluir este atendimento?')) return;
    await atendimentoService.deletar(id);
    carregar();
  };

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <div className="header">
        <h2>📋 Atendimentos</h2>
        <Link to="/atendimentos/novo" className="btn btn-primary">+ Novo Atendimento</Link>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Título</th><th>Data</th><th>Horário</th>
            <th>Profissional</th><th>Videoconferência</th><th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {atendimentos.map(a => (
            <tr key={a.id}>
              <td>{a.titulo}</td>
              <td>{a.data}</td>
              <td>{a.horario || '—'}</td>
              <td>{a.profissionalSaude?.nome || '—'}</td>
              <td>
                {a.linkVideoConferencia && (
                  <a href={a.linkVideoConferencia} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">
                    Entrar na Reunião
                  </a>
                )}
              </td>
              <td>
                <Link to={`/atendimentos/editar/${a.id}`} className="btn btn-sm">Ver/Editar</Link>
                <button onClick={() => deletar(a.id)} className="btn btn-danger btn-sm">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {atendimentos.length === 0 && <p className="empty">Nenhum atendimento cadastrado.</p>}
    </div>
  );
}

export default AtendimentoList;
