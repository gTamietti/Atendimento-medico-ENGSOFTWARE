import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { profissionalService } from '../services/api';

const CATEGORIA_LABEL = { PSICOLOGO: 'Psicólogo', FISIOTERAPEUTA: 'Fisioterapeuta', MEDICO: 'Médico' };

function ProfissionalList() {
  const [profissionais, setProfissionais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('');

  useEffect(() => { carregar(); }, []);

  const carregar = async () => {
    try {
      const resp = await profissionalService.listar();
      setProfissionais(resp.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const buscarPorNome = async () => {
    if (!busca.trim()) { carregar(); return; }
    const resp = await profissionalService.buscarPorNome(busca);
    setProfissionais(resp.data);
  };

  const filtrarCategoria = async (cat) => {
    setCategoriaFiltro(cat);
    if (!cat) { carregar(); return; }
    const resp = await profissionalService.buscarPorCategoria(cat);
    setProfissionais(resp.data);
  };

  const deletar = async (id) => {
    if (!window.confirm('Deseja excluir este profissional?')) return;
    await profissionalService.deletar(id);
    carregar();
  };

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <div className="header">
        <h2>👩‍⚕️ Profissionais de Saúde</h2>
        <Link to="/profissionais/novo" className="btn btn-primary">+ Novo Profissional</Link>
      </div>

      <div className="filtros">
        <input
          value={busca}
          onChange={e => setBusca(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && buscarPorNome()}
          placeholder="Buscar por nome..."
        />
        <button onClick={buscarPorNome} className="btn">Buscar</button>
        <select value={categoriaFiltro} onChange={e => filtrarCategoria(e.target.value)}>
          <option value="">Todas as categorias</option>
          <option value="MEDICO">Médico</option>
          <option value="PSICOLOGO">Psicólogo</option>
          <option value="FISIOTERAPEUTA">Fisioterapeuta</option>
        </select>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Nome</th><th>Telefone</th><th>Endereço</th><th>Categoria</th><th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {profissionais.map(p => (
            <tr key={p.id}>
              <td>{p.nome}</td>
              <td>{p.telefone || '—'}</td>
              <td>{p.endereco || '—'}</td>
              <td>{CATEGORIA_LABEL[p.categoria]}</td>
              <td>
                <Link to={`/profissionais/editar/${p.id}`} className="btn btn-sm">Editar</Link>
                <button onClick={() => deletar(p.id)} className="btn btn-danger btn-sm">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {profissionais.length === 0 && <p className="empty">Nenhum profissional cadastrado.</p>}
    </div>
  );
}

export default ProfissionalList;
