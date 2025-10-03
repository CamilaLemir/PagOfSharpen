// src/components/Navbar.jsx (Con padding vertical aumentado)
import React, { useState } from 'react';

function Navbar() {
    const [isSearchVisible, setIsSearchVisible] = useState(false);

    const toggleSearch = () => {
        setIsSearchVisible(!isSearchVisible);
    };

    return (
        // ⭐️ CAMBIO CLAVE: Aumentamos el relleno vertical a py-6 ⭐️
        <nav className="navbar bg-transparent py-6 relative" 
             style={{ borderBottom: '1px solid var(--color-borde)' }}>
            
            {/* === IZQUIERDA: Menú Hamburguesa === */}
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle"
                         style={{ color: 'var(--color-acento)' }}> 
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /> 
                        </svg>
                    </div>
                    
                    <ul tabIndex={0} className="menu menu-sm dropdown-content bg-white rounded-box z-[1] mt-3 w-52 p-2 shadow"
                        style={{ color: 'var(--color-texto)' }}>
                        {/* El padding aumentado da más espacio a estas opciones, haciéndolas más cómodas */}
                        <li><a className="hover:bg-gray-100">Homepage</a></li>
                        <li><a className="hover:bg-gray-100">Portfolio</a></li>
                        <li><a className="hover:bg-gray-100">About</a></li>
                    </ul>
                </div>
            </div>
            
            {/* === CENTRO: Logo de la Aplicación === */}
            <div className="navbar-center">
                {/* El tamaño del texto del logo también se beneficiará del nuevo espacio */}
                <a className="btn btn-ghost text-3xl font-extrabold" style={{ color: 'var(--color-acento)' }}>
                    Re.Activa
                </a>
            </div>
            
            {/* === DERECHA: Iconos y Búsqueda === */}
            <div className="navbar-end flex items-center">

                {/* CAMPO DE BÚSQUEDA (Expandible) */}
                <div className={`
                    absolute 
                    right-[120px] 
                    ${isSearchVisible ? 'w-64 opacity-100' : 'w-0 opacity-0 pointer-events-none'} 
                    transition-all duration-300 ease-in-out z-10 
                `}>
                    <input 
                        type="text" 
                        placeholder="Buscar desafíos, proyectos, comunidad..." 
                        className={`
                            p-2 border rounded-full w-full 
                            ${isSearchVisible ? 'visible' : 'invisible'}
                        `} 
                        style={{
                            borderColor: 'var(--color-borde)',
                            opacity: isSearchVisible ? 1 : 0,
                        }}
                    />
                </div>

                {/* BOTÓN DEL ÍCONO DE BÚSQUEDA (Gatillo) */}
                <button 
                    className="btn btn-ghost btn-circle z-20" 
                    onClick={toggleSearch} 
                    style={{ color: 'var(--color-acento)' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /> 
                    </svg>
                </button>
                
                {/* Botón de Notificaciones */}
                <button className="btn btn-ghost btn-circle" onClick={() => alert('Abrir Notificaciones')}
                        style={{ color: 'var(--color-acento)' }}>
                    <div className="indicator">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> 
                        </svg>
                        <span className="badge badge-xs badge-primary indicator-item"></span> 
                    </div>
                </button>
            </div>
            
        </nav>
    );
}

export default Navbar;