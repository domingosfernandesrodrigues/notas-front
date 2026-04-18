import { useEffect, useState } from 'react';
import { MdGrade, MdDelete } from 'react-icons/md';
import api from '../services/api';
import Button from '../components/Button';
import '../styles/Notas.css';

interface Aluno { id: number; nome: string; }
interface Disciplina { id: number; nome: string; }
interface Nota { id: number; valor: number; aluno: Aluno; disciplina: Disciplina; }

export default function Notas() {
  const [notas, setNotas] = useState<Nota[]>([]);
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([]);
  const [alunoId, setAlunoId] = useState('');
  const [disciplinaId, setDisciplinaId] = useState('');
  const [valor, setValor] = useState('');

  const carregar = async () => {
    const [n, a, d] = await Promise.all([
      api.get('/notas'), api.get('/alunos'), api.get('/disciplinas')
    ]);
    setNotas(n.data); setAlunos(a.data); setDisciplinas(d.data);
  };

  useEffect(() => { carregar(); }, []);

  const lancar = async () => {
    if (!alunoId || !disciplinaId || !valor) return;
    await api.post('/notas', {
      alunoId: parseInt(alunoId),
      disciplinaId: parseInt(disciplinaId),
      valor: parseFloat(valor)
    });
    setValor('');
    carregar();
  };

  const excluir = async (id: number) => {
    await api.delete(`/notas/${id}`);
    carregar();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>📝 Lançamento de Notas</h2>
      </div>
      <div className="form-card">
        <div className="form-grid">
          <select value={alunoId} onChange={e => setAlunoId(e.target.value)}>
            <option value="">Selecione o Aluno</option>
            {alunos.map(a => <option key={a.id} value={a.id}>{a.nome}</option>)}
          </select>
          <select value={disciplinaId} onChange={e => setDisciplinaId(e.target.value)}>
            <option value="">Selecione a Disciplina</option>
            {disciplinas.map(d => <option key={d.id} value={d.id}>{d.nome}</option>)}
          </select>
          <input type="number" min="0" max="10" step="0.1"
            placeholder="Nota (0-10)" value={valor}
            onChange={e => setValor(e.target.value)} />
          <Button label="Lançar" onClick={lancar}
            variant="primary" icon={MdGrade} />
        </div>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Aluno</th>
            <th>Disciplina</th>
            <th>Nota</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {notas.length === 0 ? (
            <tr><td colSpan={4} className="empty-state">Nenhuma nota lançada.</td></tr>
          ) : (
            notas.map(n => (
              <tr key={n.id}>
                <td>{n.aluno?.nome}</td>
                <td>{n.disciplina?.nome}</td>
                <td>
                  <span className={`nota-badge ${n.valor >= 6 ? 'nota-aprovado' : 'nota-reprovado'}`}>
                    {n.valor}
                  </span>
                </td>
                <td>
                  <Button label="" onClick={() => excluir(n.id)}
                    variant="danger" icon={MdDelete} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}