import React, { useState, useEffect } from 'react';
import { exameService } from '../services/api';

function ExameSection({ atendimentoId }) {
  const [exames, setExames] = useState([]);
  const [form, setForm] = useState({ descricao: '', posologia: '' });

  useEffect(() => { carregar(); }, [atendimentoId]);

  const carregar = async () => {
    const resp = await exameService.listarPorAtendimento(atendimentoId);
    setExames(resp.data);
  };

  const adicionar = async (e) => {
    e.preventDefault();
    await exameService.criar({ ...form, atendimento: { id: Number(atendimentoId) } });
    setForm({ descricao: '', posologia: '' });
    carregar();
  };

  const deletar = async (id) => {
    if (!window.confirm('Remover este exame?')) return;
    await exameService.deletar(id);
    carregar();
  };

  return (
    <div className="section">
      <h3>🧪 Exames de Laboratório</h3>

      {exames.length > 0 && (
        <table className="table">
          <thead>
            <tr><th>Descrição</th><th>Posologia / Instruções</th><th></th></tr>
          </thead>
          <tbody>
            {exames.map(e => (
              <tr key={e.id}>
                <td>{e.descricao}</td>
                <td>{e.posologia || '—'}</td>
                <td>
                  <button onClick={() => deletar(e.id)} className="btn btn-danger btn-sm">Remover</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <form onSubmit={adicionar} className="form inline-form">
        <input
          required
          placeholder="Descrição do exame *"
          value={form.descricao}
          onChange={e => setForm(f => ({ ...f, descricao: e.target.value }))}
        />
        <input
          placeholder="Posologia / instruções (ex: jejum 8h)"
          value={form.posologia}
          onChange={e => setForm(f => ({ ...f, posologia: e.target.value }))}
        />
        <button type="submit" className="btn btn-primary">Adicionar Exame</button>
      </form>
    </div>
  );
}

export default ExameSection;
