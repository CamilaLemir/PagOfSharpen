// src/components/Footer.jsx
import React from 'react';

function Footer() {
    return (
        // ⭐️ 2c: Footer elevado con más contenido ⭐️
        <footer 
            className="w-full py-8 mt-16 text-sm text-center border-t shadow-lg relative" 
            style={{ backgroundColor: 'white', borderColor: 'var(--color-borde)' }}
        >
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center">
                
                {/* 1. SECCIÓN DE COPYRIGHT Y TEXTO */}
                <div className="mb-4 md:mb-0 text-left md:text-left">
                    <p>Re.Activa | Hecho con ❤️ en React para la comunidad creativa.</p>
                    <p className="text-xs text-gray-500 mt-1">© {new Date().getFullYear()} Todos los derechos reservados.</p>
                </div>

                {/* 2. SECCIÓN DE ENLACES RÁPIDOS */}
                <div className="flex space-x-6">
                    <a href="#comunidad" className="hover:text-gray-700 transition-colors" style={{ color: 'var(--color-acento)' }}>Comunidad</a>
                    <a href="#recursos" className="hover:text-gray-700 transition-colors" style={{ color: 'var(--color-acento)' }}>Recursos</a>
                    <a href="#contacto" className="hover:text-gray-700 transition-colors" style={{ color: 'var(--color-acento)' }}>Contacto</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;