"use client";
import { useState, useEffect } from 'react';

export default function AdminLeon() {
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [pass, setPass] = useState("");
  const [form, setForm] = useState({
    title: "", tag: "NEWS", description: "", date: "", time: "", location: ""
  });

  // Evita errores de hidratación (Next.js)
  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (pass === "LeonAdmin2026") {
      setIsLoggedIn(true);
    } else {
      alert("Clave incorrecta");
    }
  };

  const publish = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/contacto/admin/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, password: pass }),
      });

      if (res.ok) {
        alert("¡Publicado! Los cambios se verán en la web.");
        setForm({ title: "", tag: "NEWS", description: "", date: "", time: "", location: "" });
      } else {
        alert("Error al conectar con la API.");
      }
    } catch (error) {
      alert("Error de conexión.");
    }
  };

  if (!isLoggedIn) {
    return (
      <div style={{ backgroundColor: 'black', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'sans-serif' }}>
        <form onSubmit={handleLogin} style={{ textAlign: 'center' }}>
          <h1 style={{ fontStyle: 'italic', fontWeight: '900', letterSpacing: '-1px' }}>LEÓN ADMIN</h1>
          <input 
            type="password" placeholder="Clave Maestra" 
            style={{ width: '100%', padding: '15px', borderRadius: '10px', border: '1px solid #222', backgroundColor: '#111', color: 'white', marginBottom: '10px', outline: 'none' }}
            onChange={e => setPass(e.target.value)}
          />
          <button style={{ width: '100%', padding: '15px', borderRadius: '10px', border: 'none', backgroundColor: '#1DB954', color: 'black', fontWeight: 'bold', cursor: 'pointer' }}>ACCEDER</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'black', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif', padding: '20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #222', paddingBottom: '20px', marginBottom: '30px' }}>
          <h2 style={{ fontStyle: 'italic', color: '#1DB954' }}>NUEVA ENTRADA</h2>
          <button onClick={() => setIsLoggedIn(false)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer' }}>Cerrar</button>
        </header>

        <form onSubmit={publish} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <label style={{ fontSize: '10px', fontWeight: 'bold', color: '#666' }}>SECCIÓN</label>
          <select 
            style={{ padding: '15px', borderRadius: '10px', backgroundColor: '#111', color: 'white', border: '1px solid #333' }}
            value={form.tag} onChange={e => setForm({...form, tag: e.target.value})}
          >
            <option value="NEWS">NOVEDADES (BLOG)</option>
            <option value="TOUR">TOUR 2026 (FECHAS)</option>
          </select>

          <input 
            placeholder="Título (Ej: Nuevo Single o Ciudad)" required
            style={{ padding: '15px', borderRadius: '10px', backgroundColor: '#111', color: 'white', border: '1px solid #333' }}
            value={form.title} onChange={e => setForm({...form, title: e.target.value})}
          />

          <textarea 
            placeholder="Descripción o detalles" rows="3"
            style={{ padding: '15px', borderRadius: '10px', backgroundColor: '#111', color: 'white', border: '1px solid #333' }}
            value={form.description} onChange={e => setForm({...form, description: e.target.value})}
          />

          {form.tag === "TOUR" && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input type="date" style={{ padding: '10px', borderRadius: '10px' }} onChange={e => setForm({...form, date: e.target.value})} required />
              <input type="time" style={{ padding: '10px', borderRadius: '10px' }} onChange={e => setForm({...form, time: e.target.value})} required />
              <input placeholder="Sala / Recinto" style={{ padding: '10px', borderRadius: '10px', gridColumn: 'span 2' }} onChange={e => setForm({...form, location: e.target.value})} required />
            </div>
          )}

          <button style={{ padding: '20px', borderRadius: '10px', border: 'none', backgroundColor: 'white', color: 'black', fontWeight: '900', cursor: 'pointer', marginTop: '20px' }}>
            PUBLICAR AHORA
          </button>
        </form>
      </div>
    </div>
  );
}