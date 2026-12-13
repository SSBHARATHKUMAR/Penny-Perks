import React, {useState} from 'react';
import api from '../services/api';

export default function AdminLogin() {
  const [form, setForm] = useState({email:'', password:''});
  const [token, setToken] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const res = await api.login(form);
    setToken(res?.token || null);
  };

  return (
    <div style={{padding:20}}>
      <h1>Admin Login</h1>
      {token ? <p>Logged in. Token saved in memory.</p> : (
        <form onSubmit={submit}>
          <div><input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></div>
          <div><input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required /></div>
          <button type="submit">Login</button>
        </form>
      )}
    </div>
  );
}
