import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import './index.css';

function EcoLogo({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="g2" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="45" fill="url(#g1)" />
      <path d="M50 25 C65 25, 75 40, 60 55 C50 65, 35 70, 30 60" stroke="url(#g2)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <circle cx="52" cy="42" r="3" fill="#FFF7ED" opacity="0.9" />
    </svg>
  );
}

const AUTH_KEY = "eco_demo_authenticated";
function isAuthenticated() {
  return localStorage.getItem(AUTH_KEY) === "true";
}
function loginDemo() {
  localStorage.setItem(AUTH_KEY, "true");
}
function logoutDemo() {
  localStorage.removeItem(AUTH_KEY);
}

function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    // Ahora acepta cualquier credencial no vacía
    if (!email || !password) {
      setError("Por favor completa ambos campos.");
      return;
    }
    loginDemo();
    navigate("/home");
  }

  return (
    <div style={{minHeight: '100vh', display:'flex', alignItems:'center', justifyContent:'center', padding: 24}}>
      <div style={{maxWidth: 1000, width:'100%', display:'grid', gridTemplateColumns: '1fr', gap: 20}}>
        <section style={{padding:20, background:'#fff', borderRadius:16}}>
          <div style={{display:'flex', gap:12, alignItems:'center'}}>
            <div className="logo-circle" style={{background:'#ECFCCB'}}>
              <EcoLogo size={40} />
            </div>
            <div>
              <h2 style={{margin:0, color:'#065F46'}}>Eco</h2>
              <p style={{margin:0, color:'#6b7280'}}>Entretenimiento sostenible</p>
            </div>
          </div>
          <p style={{marginTop:12, color:'#374151'}}>Eco propone una experiencia minimalista y accesible, enfocada en descubrimiento responsable.</p>
          <ul style={{marginTop:12, color:'#374151'}}>
            <li><strong>Curaduría con propósito</strong> - Contenido seleccionado bajo criterios responsables.</li>
            <li><strong>Interfaz accesible</strong> - Diseñado para distintos perfiles de usuario.</li>
          </ul>
          <div style={{marginTop:12, fontSize:12, color:'#9CA3AF'}}>(Demo: cualquier correo y contraseña válidos)</div>
        </section>

        <aside style={{padding:24, background:'#fff', borderRadius:16}}>
          <h3 style={{margin:0, color:'#065F46'}}>Inicia sesión</h3>
          <p style={{color:'#6b7280'}}>Bienvenido a Eco</p>

          <form onSubmit={handleSubmit} style={{display:'grid', gap:12}}>
            <div>
              <label style={{fontSize:12, color:'#374151'}}>Correo electrónico</label>
              <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="tu@correo.com" style={{width:'100%', padding:10, borderRadius:8, border:'1px solid #e5e7eb'}} />
            </div>
            <div>
              <label style={{fontSize:12, color:'#374151'}}>Contraseña</label>
              <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" style={{width:'100%', padding:10, borderRadius:8, border:'1px solid #e5e7eb'}} />
            </div>

            {error && <div style={{color:'#b91c1c'}}>{error}</div>}

            <button type="submit" className="btn-accept">Entrar</button>
            <div style={{fontSize:12, color:'#9CA3AF'}}> (Demo local — no guarda datos reales)</div>
          </form>

          <div style={{marginTop:12, borderTop:'1px solid #f3f4f6', paddingTop:12, fontSize:12, color:'#6b7280'}}>¿No tienes cuenta? <span style={{color:'#10B981'}}>Regístrate</span></div>
        </aside>
      </div>
    </div>
  );
}

function Header() {
  const navigate = useNavigate();
  function handleLogout() {
    logoutDemo();
    navigate('/login');
  }
  return (
    <header style={{background:'#fff', boxShadow:'0 1px 3px rgba(0,0,0,0.06)'}}>
      <div style={{maxWidth:1100, margin:'0 auto', padding:16, display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <div className="logo-circle" style={{background:'#ECFDF5'}}>
            <EcoLogo size={36} />
          </div>
          <div>
            <div style={{fontWeight:600, color:'#065F46'}}>Eco</div>
            <div style={{fontSize:12, color:'#6b7280'}}>Entretenimiento sostenible</div>
          </div>
        </div>

        <nav style={{display:'flex', gap:16, alignItems:'center'}}>
          <a href="#/home" style={{color:'#065F46'}}>Inicio</a>
          <a href="#/catalog" style={{color:'#065F46'}}>Catálogo</a>
          <a href="#/profile" style={{color:'#065F46'}}>Perfil</a>
          <a href="#/help" style={{color:'#065F46'}}>Ayuda</a>
        </nav>

        <div style={{display:'flex', gap:8}}>
          <button onClick={()=>navigate('/profile')} style={{padding:'8px 10px', borderRadius:8, border:'1px solid #ecfdf5'}}>Mi cuenta</button>
          <button onClick={handleLogout} className="btn-logout">Salir</button>
        </div>
      </div>
    </header>
  );
}

const sampleCards = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  title: `Título Ejemplo ${i + 1}`,
  subtitle: `Serie / Película • ${80 + i}%`,
}));

function Home() {
  return (
    <div style={{minHeight:'100vh', background:'#f8fafc', paddingBottom:40}}>
      <Header />
      <main style={{maxWidth:1100, margin:'0 auto', padding:16}}>
        <section style={{marginBottom:24}}>
          <h2 style={{color:'#065F46'}}>Bienvenido a Eco</h2>
          <p style={{color:'#6b7280'}}>Tu espacio de entretenimiento responsable. Explora nuestras curadurías y descubre contenido con propósito.</p>
        </section>

        <section>
          <h3 style={{color:'#92400e'}}>Recomendado para ti</h3>
          <div className="grid" style={{marginTop:12}}>
            {sampleCards.map(card => (
              <article key={card.id} className="card">
                <div style={{height:160, borderRadius:8, background:'linear-gradient(135deg,#ECFDF5,#FEF3C7)', display:'flex', alignItems:'flex-end', padding:10}}>
                  <div style={{background:'rgba(255,255,255,0.85)', padding:'4px 8px', borderRadius:6, fontSize:12, fontWeight:600}}>{card.subtitle}</div>
                </div>
                <h4 style={{marginTop:8}}>{card.title}</h4>
                <div style={{fontSize:12, color:'#6b7280'}}>Descripción corta o etiqueta</div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Profile() {
  return (
    <div style={{minHeight:'100vh', background:'#f8fafc'}}>
      <Header />
      <main style={{maxWidth:800, margin:'0 auto', padding:16}}>
        <h2 style={{color:'#065F46'}}>Perfil</h2>
        <p style={{color:'#6b7280'}}>Área de perfil de usuario (simulada).</p>
      </main>
    </div>
  );
}

function Help() {
  return (
    <div style={{minHeight:'100vh', background:'#f8fafc'}}>
      <Header />
      <main style={{maxWidth:800, margin:'0 auto', padding:16}}>
        <h2 style={{color:'#065F46'}}>Ayuda</h2>
        <p style={{color:'#6b7280'}}>Preguntas frecuentes y soporte (simulado).</p>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={isAuthenticated() ? <Navigate to="/home" /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/catalog" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/help" element={<ProtectedRoute><Help /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
