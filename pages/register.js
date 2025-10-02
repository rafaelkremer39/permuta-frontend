import { useState } from 'react';

export default function Register() {
  const [form, setForm] = useState({
    name:'', email:'', password:'', cargo:'', orgao:'', localAtual:'', localDesejado:''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/register`, {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    alert(data.success ? 'Cadastrado com sucesso!' : data.error);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Cadastro de Permuta</h1>
      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <div key={key} style={{ marginBottom: '10px' }}>
            <input
              type={key === 'password' ? 'password' : 'text'}
              placeholder={key}
              value={form[key]}
              onChange={(e) => setForm({...form, [key]: e.target.value})}
              style={{ padding: '5px', width: '300px' }}
              required
            />
          </div>
        ))}
        <button type="submit">Cadastrar</button>
      </form>
      <a href="/">Voltar</a>
    </div>
  );
}
