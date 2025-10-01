import React from 'react';

function Navbar() {
  return (
    <nav className="flex justify-between items-center py-4" 
         style={{ borderBottom: '1px solid var(--color-borde)' }}>
      
      <div className="logo">
        <h1 className="text-3xl font-extrabold" style={{ color: 'var(--color-acento)' }}>
            Re.Activa
        </h1>
      </div>
      
      <div className="flex space-x-4">
        {['Comunidad', 'Mis Proyectos', 'Perfil'].map((text) => (
            <button 
                key={text}
                // Fondo lila pastel, texto oscuro
                style={{ backgroundColor: 'var(--color-acento)', color: 'var(--color-texto)' }}
                className="px-5 py-2 rounded-lg font-semibold hover:opacity-80 transition-opacity shadow-md"
            >
                {text}
            </button>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;