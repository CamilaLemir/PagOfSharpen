import React, { useState, useEffect } from 'react';
import { desafiosArray } from './Desafios.jsx'; 

const getDesafioDiario = () => {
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

    useEffect(() => {
        generarDesafioAleatorio(desafioDiario);
    }, [desafioDiario]); 

    const generarDesafioAleatorio = (baseDesafio) => {
        if (desafiosArray.length === 0) return; 

        let nuevoDesafio;
        
        do {
            const nuevoIndice = Math.floor(Math.random() * desafiosArray.length);
            nuevoDesafio = desafiosArray[nuevoIndice];
        } while (nuevoDesafio === baseDesafio || nuevoDesafio === desafioAlternativo);
      
        setDesafioAlternativo(nuevoDesafio);
    };
    return (
        <section className="flex flex-col items-center flex-grow p-8 justify-center">
            <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-start gap-12 pb-24 px-4">
                <div className="w-full md:w-1/2 text-center md:text-left border-r md:pr-12" 
                     style={{ borderColor: 'var(--color-borde)' }}>
                    
                    <h2 className="text-xl font-semibold mb-4 text-gray-700">Tu Desafío Diario</h2>
                    <p className="
                        text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-snug 
                        break-words
                    ">         
                        <span style={{ color: 'var(--color-acento)' }}>{desafioDiario}</span>
                    </p>
                </div>
                <div className="w-full md:w-1/2 text-center md:pl-12">
            
                    <h2 className="text-xl font-semibold mb-4 text-gray-700">¿No te gusta? Prueba este</h2>
                    <p className="
                        text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-snug 
                        mb-8 break-words
                    ">
                        <span style={{ color: 'var(--color-acento)' }}>{desafioAlternativo}</span>
                    </p>
                    <button 
                        onClick={() => generarDesafioAleatorio(desafioDiario)} 
                        style={{ backgroundColor: 'var(--color-acento)', color: 'var(--color-texto)' }}
                        className="
                            px-8 py-3 rounded-xl text-lg font-bold hover:opacity-80 
                            transition-opacity shadow-lg mt-4
                      "
                    >
                        Generar Nuevo Desafío Aleatorio
                    </button>
                </div>
            </div>
            
        </section>
    );
}
export default Hero;