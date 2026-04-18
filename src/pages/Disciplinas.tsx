import { useEffect, useState } from 'react';
import { MdAdd, MdDelete } from 'react-icons/md';
import api from '../services/api';
import Button from '../components/Button';
import '../styles/Disciplinas.css';

interface Disciplina { id: number; nome: string; }

export default function Disciplinas() {
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([]);
  const [nome, setNome] = useState('');

  const carregar = async () => {
    const res = await api.get('/disciplinas');
    setDisciplinas(res.data);
  };

  useEffect(() => { carregar(); }, []);

  const adicionar = async () => {
    if (!nome.trim()) return;
    await api.post('/disciplinas', { nome });
    setNome('');
    carregar();
  };

  const excluir = async (id: number) => {
    await api.delete(`/disciplinas/${id}`);
    carregar();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>📖 Disciplinas</h2>
      </div>
      <div className="form-row">
        <input placeholder="Nome da disciplina" value={nome}
          onChange={e => setNome(e.target.value)} />
        <Button label="Adicionar" onClick={adicionar}
          variant="success" icon={MdAdd} />
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {disciplinas.length === 0 ? (
            <tr><td colSpan={2} className="empty-state">Nenhuma disciplina cadastrada.</td></tr>
          ) : (
            disciplinas.map(d => (
              <tr key={d.id}>
                <td>{d.nome}</td>
                <td>
                  <Button label="" onClick={() => excluir(d.id)}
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