import { useEffect, useState } from 'react';

export default function Home() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/all`)
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Permutas Disponíveis</h1>
      <ul>
        {users.length === 0 && <li>Nenhum usuário cadastrado</li>}
        {users.map(user => (
          <li key={user.id}>
            {user.name} - {user.cargo} - {user.local_atual} → {user.local_desejado}
          </li>
        ))}
      </ul>
      <a href="/register">Cadastrar-se</a>
    </div>
  );
}
