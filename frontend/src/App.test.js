import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

jest.mock('./components/ProfissionalList', () => () => <div>ProfissionalList</div>);
jest.mock('./components/ProfissionalForm', () => () => <div>ProfissionalForm</div>);
jest.mock('./components/AtendimentoList', () => () => <div>AtendimentoList</div>);
jest.mock('./components/AtendimentoForm', () => () => <div>AtendimentoForm</div>);

test('renderiza navbar com título Agenda Médica', () => {
  render(<App />);
  expect(screen.getByText(/Agenda Médica/i)).toBeInTheDocument();
});

test('renderiza links de navegação', () => {
  render(<App />);
  expect(screen.getByText('Profissionais')).toBeInTheDocument();
  expect(screen.getByText('Atendimentos')).toBeInTheDocument();
});
