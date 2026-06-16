import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { profissionalService } from '../services/api';

function ProfissionalForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nome: '', telefone: '', endereco: '', categoria: 'MEDICO' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      profissionalService.buscar(id).then(r => setForm({
        nome: r.data.nome || '',
        telefone: r.data.telefone || '',
        endereco: r.data.endereco || '',
        categoria: r.data.categoria || 'MEDICO',
      }));
    }
  }, [id]);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const salvar = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) await profissionalService.atualizar(id, form);
      else await profissionalService.criar(form);
      navigate('/profissionais');
    } catch {
      alert('Erro ao salvar. Verifique os campos obrigatórios.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>{id ? 'Editar' : 'Novo'} Profissional de Saúde</h2>
      <form onSubmit={salvar} className="form">
        <label>Nome *</label>
        <input required value={form.nome} onChange={set('nome')} placeholder="Nome completo" />

        <label>Telefone</label>
        <input value={form.telefone} onChange={set('telefone')} placeholder="(11) 99999-9999" />

        <label>Endereço</label>
        <input value={form.endereco} onChange={set('endereco')} placeholder="Rua, número, cidade" />

        <label>Categoria *</label>
        <select required value={form.categoria} onChange={set('categoria')}>
          <option value="MEDICO">Médico</option>
          <option value="PSICOLOGO">Psicólogo</option>
          <option value="FISIOTERAPEUTA">Fisioterapeuta</option>
        </select>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Salvando...' : 'Salvar'}
          </button>
          <button type="button" className="btn" onClick={() => navigate('/profissionais')}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}

export default ProfissionalForm;
