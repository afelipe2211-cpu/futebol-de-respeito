'use client';
import { useState } from 'react';

export default function BookingForm({ gameId, disabled }: { gameId: string; disabled: boolean }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(''); setLoading(true);
    const fd = new FormData(e.currentTarget);
    const response = await fetch('/api/checkout', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ gameId, name: fd.get('name'), phone: fd.get('phone') }) });
    const data = await response.json();
    if (!response.ok) { setError(data.error || 'Não foi possível iniciar o pagamento.'); setLoading(false); return; }
    window.location.href = data.url;
  }
  return <form onSubmit={submit}>
    <div className="field"><label>Seu nome</label><input name="name" required minLength={2} placeholder="Ex.: João Silva" /></div>
    <div className="field"><label>Telemóvel</label><input name="phone" required minLength={9} placeholder="Ex.: 912 345 678" /></div>
    {error && <p className="notice error">{error}</p>}
    <button className="btn" disabled={disabled || loading}>{disabled ? 'Inscrições encerradas' : loading ? 'A abrir pagamento…' : 'Pagar e garantir vaga'}</button>
    <p className="muted" style={{fontSize:13}}>O nome só entra na lista após o pagamento ser confirmado.</p>
  </form>
}
