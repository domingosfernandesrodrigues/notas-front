import { useEffect, useState } from 'react';
import { MdPersonAdd, MdDelete } from 'react-icons/md';
import api from '../services/api';
import Button from '../components/Button';
import '../styles/Alunos.css';

interface Aluno { id: number; nome: string; matricula: string; }

export default function Alunos() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [nome, setNome] = useState('');
  const [matricula, setMatricula] = useState('');

  const carregar = async () => {
    const res = await api.get('/alunos');
    setAlunos(res.data);
  };

  useEffect(() => { carregar(); }, []);

  const adicionar = async () => {
    if (!nome.trim() || !matricula.trim()) return;
    await api.post('/alunos', { nome, matricula });
    setNome(''); setMatricula('');
    carregar();
  };

  const excluir = async (id: number) => {
    await api.delete(`/alunos/${id}`);
    carregar();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>👨‍🎓 Alunos</h2>
      </div>
      <div className="form-row">
        <input placeholder="Nome do aluno" value={nome}
          onChange={e => setNome(e.target.value)} />
        <input placeholder="Matrícula" value={matricula}
          onChange={e => setMatricula(e.target.value)} />
        <Button label="Adicionar" onClick={adicionar}
          variant="success" icon={MdPersonAdd} />
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Matrícula</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunos.length === 0 ? (
            <tr><td colSpan={3} className="empty-state">Nenhum aluno cadastrado.</td></tr>
          ) : (
            alunos.map(a => (
              <tr key={a.id}>
                <td>{a.nome}</td>
                <td>{a.matricula}</td>
                <td>
                  <Button label="" onClick={() => excluir(a.id)}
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