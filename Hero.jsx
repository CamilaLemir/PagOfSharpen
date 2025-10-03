import React, { useState, useEffect } from 'react';
import { desafiosArray } from './Desafios.jsx'; 

const getDesafioDiario = () => {
    // ... (lógica sin cambios)
    if (desafiosArray.length === 0) return "¡El Array de Desafíos está vacío!";
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    const index = dayOfYear % desafiosArray.length;
    return desafiosArray[index];
};

function Hero() {
    const [desafioDiario] = useState(getDesafioDiario);
    const [desafioAlternativo, setDesafioAlternativo] = useState("");

    const generarDesafioAleatorio = (baseDesafio) => {
        // ... (lógica sin cambios)
        if (desafiosArray.length === 0) return; 
        let nuevoDesafio;
        
        do {
            const nuevoIndice = Math.floor(Math.random() * desafiosArray.length);
            nuevoDesafio = desafiosArray[nuevoIndice];
        } while (nuevoDesafio === baseDesafio || nuevoDesafio === desafioAlternativo);
      
        setDesafioAlternativo(nuevoDesafio);
    };

    useEffect(() => {
        if (desafioDiario !== "¡El Array de Desafíos está vacío!") {
            generarDesafioAleatorio(desafioDiario);
        }
    }, [desafioDiario]); 

    return (
        <section className="flex flex-col items-center flex-grow p-8 justify-center">
            
            <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-start gap-12 pb-24 px-4">
                
                {/* === MITAD IZQUIERDA: DESAFÍO DIARIO === */}
                <div className="w-full md:w-1/2 text-center md:text-left md:pr-12"> 
                    <h2 className="text-xl font-semibold mb-4 text-gray-700 w-full text-left">Tu Desafío Diario</h2>
                    
                    {/* TAMAÑO DE FUENTE GRANDE */}
                    <p className="
                        min-h-48 sm:min-h-32 lg:min-h-40 
                        text-4xl 
                        font-extrabold leading-snug break-words px-4 text-left
                    ">
                        <span style={{ color: 'var(--color-acento)' }}>{desafioDiario}</span>
                    </p>
                </div>

                {/* === MITAD DERECHA: DESAFÍO ALEATORIO === */}
                <div className="w-full md:w-1/2 text-center md:pl-12">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700 w-full text-right">¿No te gusta? Prueba este</h2>
                    
                    {/* TAMAÑO DE FUENTE GRANDE */}
                    <p className="
                        min-h-48 sm:min-h-32 lg:min-h-40 
                        text-4xl 
                        font-extrabold leading-snug mb-8 break-words px-4 text-right
                    ">
                        <span style={{ color: 'var(--color-acento)' }}>{desafioAlternativo}</span>
                    </p>
                </div>
            </div>
            
            {/* ⭐️ AJUSTE CLAVE: Movido más a la izquierda (right-112) y Elevado (bottom-32) ⭐️ */}
            <button 
                onClick={() => generarDesafioAleatorio(desafioDiario)} 
                style={{ backgroundColor: 'var(--color-acento)', color: 'var(--color-texto)' }}
                className="
                    fixed bottom-32 right-112 // CLAVE: right-112 lo acerca más al centro
                    px-8 py-3 rounded-xl text-lg font-bold hover:opacity-80 
                    transition-opacity shadow-lg z-10
                "
            >
                Generar Nuevo Desafío Aleatorio
            </button>
            
        </section>
    );
}
export default Hero;