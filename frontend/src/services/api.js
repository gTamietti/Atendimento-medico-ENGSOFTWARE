import axios from 'axios';

function resolveApiUrl() {
  const raw = process.env.REACT_APP_API_URL;
  if (!raw) return 'http://localhost:8080/api';
  let url = raw.trim();
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
  url = url.replace(/\/+$/, '');
  if (!/\/api$/i.test(url)) url = `${url}/api`;
  return url;
}

const api = axios.create({
  baseURL: resolveApiUrl(),
  headers: { 'Content-Type': 'application/json' }
});

export const profissionalService = {
  listar: () => api.get('/profissionais'),
  buscar: (id) => api.get(`/profissionais/${id}`),
  buscarPorNome: (nome) => api.get(`/profissionais/buscar?nome=${encodeURIComponent(nome)}`),
  buscarPorCategoria: (cat) => api.get(`/profissionais/categoria/${cat}`),
  criar: (prof) => api.post('/profissionais', prof),
  atualizar: (id, prof) => api.put(`/profissionais/${id}`, prof),
  deletar: (id) => api.delete(`/profissionais/${id}`)
};

export const atendimentoService = {
  listar: () => api.get('/atendimentos'),
  buscar: (id) => api.get(`/atendimentos/${id}`),
  criar: (at) => api.post('/atendimentos', at),
  atualizar: (id, at) => api.put(`/atendimentos/${id}`, at),
  deletar: (id) => api.delete(`/atendimentos/${id}`)
};

export const receitaService = {
  listarPorAtendimento: (atId) => api.get(`/receitas/atendimento/${atId}`),
  criar: (receita) => api.post('/receitas', receita),
  deletar: (id) => api.delete(`/receitas/${id}`)
};

export const exameService = {
  listarPorAtendimento: (atId) => api.get(`/exames/atendimento/${atId}`),
  criar: (exame) => api.post('/exames', exame),
  deletar: (id) => api.delete(`/exames/${id}`)
};

export default api;
