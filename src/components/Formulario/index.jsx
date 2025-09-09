import React, { useState, useEffect } from 'react';

const Formulario = () => {
    const [notaA, setNotaA] = useState(0);
    const [notaB, setNotaB] = useState(0);
    const [notaC, setNotaC] = useState(0);

    useEffect(() => {
        console.log("o componente foi montado");

        return () => {
            console.log("o componente foi desmontado");
        };
    }, []);

    const renderizaResultado = () => {
        const media = (notaA + notaB + notaC) / 3;
        if (media >= 7) {
            return <p>O aluno foi aprovado.</p>;
        } else {
            return <p>O aluno foi reprovado.</p>;
        }
    };

    return (
        <form>
            <ul>
                {[1,2,3,4,5].map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>

            <input type="number" placeholder="Nota matéria A" onChange={(e) => setNotaA(e.target.value)} />
            <input type="number" placeholder="Nota matéria B" onChange={(e) => setNotaB(e.target.value)} />
            <input type="number" placeholder="Nota matéria C" onChange={(e) => setNotaC(e.target.value)} />
            {renderizaResultado()}
        </form>
    )
}

export default Formulario;
