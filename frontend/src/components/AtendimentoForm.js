import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { atendimentoService, profissionalService } from '../services/api';
import ReceitaSection from './ReceitaSection';
import ExameSection from './ExameSection';

function AtendimentoForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profissionais, setProfissionais] = useState([]);
  const [form, setForm] = useState({ titulo: '', data: '', horario: '', profissionalSaudeId: '', linkVideoConferencia: '' });
  const [loading, setLoading] = useState(false);
  const [savedId, setSavedId] = useState(id || null);

  useEffect(() => {
    profissionalService.listar().then(r => setProfissionais(r.data));
    if (id) {
      atendimentoService.buscar(id).then(r => {
        const a = r.data;
        setForm({
          titulo: a.titulo || '',
          data: a.data || '',
          horario: a.horario || '',
          profissionalSaudeId: a.profissionalSaude?.id || '',
          linkVideoConferencia: a.linkVideoConferencia || '',
        });
      });
    }
  }, [id]);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const salvar = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        titulo: form.titulo,
        data: form.data,
        horario: form.horario || null,
        profissionalSaude: form.profissionalSaudeId ? { id: Number(form.profissionalSaudeId) } : null,
        linkVideoConferencia: form.linkVideoConferencia || null,
      };

      if (id) {
        await atendimentoService.atualizar(id, payload);
        alert('Atendimento atualizado!');
      } else {
        const resp = await atendimentoService.criar(payload);
        const novoId = resp.data.id;
        const link = resp.data.linkVideoConferencia;
        setSavedId(novoId);
        setForm(f => ({ ...f, linkVideoConferencia: link }));
        alert(`Atendimento criado! Link da reunião gerado:\n${link}`);
      }
    } catch {
      alert('Erro ao salvar. Verifique os campos obrigatórios.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>{id ? 'Editar' : 'Novo'} Atendimento</h2>

      <form onSubmit={salvar} className="form">
        <label>Título *</label>
        <input required value={form.titulo} onChange={set('titulo')} placeholder="Ex: Consulta inicial" />

        <label>Data *</label>
        <input type="date" required value={form.data} onChange={set('data')} />

        <label>Horário</label>
        <input type="time" value={form.horario} onChange={set('horario')} />

        <label>Profissional de Saúde</label>
        <select value={form.profissionalSaudeId} onChange={set('profissionalSaudeId')}>
          <option value="">Selecione um profissional...</option>
          {profissionais.map(p => (
            <option key={p.id} value={p.id}>{p.nome} — {p.categoria}</option>
          ))}
        </select>

        {form.linkVideoConferencia && (
          <div className="jitsi-link">
            <label>🎥 Link da Videoconferência</label>
            <div className="link-actions">
              <input readOnly value={form.linkVideoConferencia} />
              <button type="button" className="btn btn-sm" onClick={() => {
                navigator.clipboard.writeText(form.linkVideoConferencia);
                alert('Link copiado!');
              }}>Copiar</button>
              <a href={form.linkVideoConferencia} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">Abrir</a>
            </div>
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Salvando...' : 'Salvar'}
          </button>
          <button type="button" className="btn" onClick={() => navigate('/atendimentos')}>Ver Lista</button>
        </div>
      </form>

      {savedId && (
        <>
          <ReceitaSection atendimentoId={savedId} />
          <ExameSection atendimentoId={savedId} />
        </>
      )}
    </div>
  );
}

export default AtendimentoForm;
