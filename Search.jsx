// src/components/Search.jsx
import React from 'react';

function Search() {
  return (
    // Estilos de la barra de búsqueda (usando la sintaxis de variable CSS)
    <label className="flex items-center gap-2 rounded-full p-2 max-w-xl w-full"
           style={{ border: '1px solid var(--color-borde)', backgroundColor: 'var(--color-fondo)' }}>
      {/* Ícono de búsqueda */}
      <svg className="h-5 w-5 opacity-70 ml-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
        <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
          <circle cx="20" cy="20" r="16"></circle>
          <path d="m32 32l11 11"></path>
        </g>
      </svg>
      <input 
        type="search" 
        required 
        placeholder="Buscar desafíos, proyectos, comunidad..." 
        className="flex-grow bg-transparent outline-none placeholder:text-gray-500"
      />
      <button 
        className="
          ml-2 px-3 py-1 
          rounded-full text-sm 
          hover:bg-gray-100 transition-colors 
          font-semibold
        "
        style={{ color: 'var(--color-texto)', backgroundColor: 'transparent' }}
      >
        Filtros
      </button>
    </label>
  );
}

export default Search;