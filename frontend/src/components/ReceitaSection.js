import React, { useState, useEffect } from 'react';
import { receitaService } from '../services/api';

const TIPOS = [
  { value: 'REMEDIO', label: 'Remédio' },
  { value: 'ATIVIDADE_FISICA', label: 'Atividade Física' },
  { value: 'ATIVIDADE_MENTAL', label: 'Atividade Mental' },
];

function ReceitaSection({ atendimentoId }) {
  const [receitas, setReceitas] = useState([]);
  const [form, setForm] = useState({ tipo: 'REMEDIO', descricao: '', conteudo: '' });

  useEffect(() => { carregar(); }, [atendimentoId]);

  const carregar = async () => {
    const resp = await receitaService.listarPorAtendimento(atendimentoId);
    setReceitas(resp.data);
  };

  const adicionar = async (e) => {
    e.preventDefault();
    await receitaService.criar({ ...form, atendimento: { id: Number(atendimentoId) } });
    setForm({ tipo: 'REMEDIO', descricao: '', conteudo: '' });
    carregar();
  };

  const deletar = async (id) => {
    if (!window.confirm('Remover esta receita?')) return;
    await receitaService.deletar(id);
    carregar();
  };

  return (
    <div className="section">
      <h3>💊 Receitas / Prescrições</h3>

      {receitas.length > 0 && (
        <table className="table">
          <thead>
            <tr><th>Tipo</th><th>Descrição</th><th>Conteúdo</th><th></th></tr>
          </thead>
          <tbody>
            {receitas.map(r => (
              <tr key={r.id}>
                <td>{TIPOS.find(t => t.value === r.tipo)?.label}</td>
                <td>{r.descricao}</td>
                <td>{r.conteudo}</td>
                <td>
                  <button onClick={() => deletar(r.id)} className="btn btn-danger btn-sm">Remover</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <form onSubmit={adicionar} className="form inline-form">
        <select value={form.tipo} onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))}>
          {TIPOS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <input
          placeholder="Descrição (ex: Amoxicilina 500mg)"
          value={form.descricao}
          onChange={e => setForm(f => ({ ...f, descricao: e.target.value }))}
        />
        <input
          placeholder="Conteúdo / detalhes"
          value={form.conteudo}
          onChange={e => setForm(f => ({ ...f, conteudo: e.target.value }))}
        />
        <button type="submit" className="btn btn-primary">Adicionar Receita</button>
      </form>
    </div>
  );
}

export default ReceitaSection;
