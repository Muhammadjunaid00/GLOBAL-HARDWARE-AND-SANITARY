import React, { useState } from 'react';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <main style={{
      maxWidth: '500px',
      margin: '40px auto',
      padding: '20px',
      fontFamily: 'Arial',
      textAlign: 'center'
    }}>
      <h1>GLOBAL HARDWARE</h1>
      <h3>AND SANITARY</h3>
      <h2>Owner / Staff Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{padding: '12px', width: '90%', margin: '10px'}}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{padding: '12px', width: '90%', margin: '10px'}}
      />

      <button style={{
        padding: '12px 35px',
        background: '#176b55',
        color: 'white',
        border: 'none',
        borderRadius: '8px'
      }}>
        Login
      </button>

      <p>Shop Management System · PKR</p>
    </main>
  );
}
