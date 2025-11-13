import { useState, type ChangeEvent, type JSX } from "react";

const FullName  = (): JSX.Element => { 
    const [inputValue, setInputValue] = useState<string>(""); // lo que el usuario escribe
    const [_name, setName] = useState<string | null>(null);    

    return (
        <>
            <p>{_name ? `Hola, ${_name}` : "Sin nombre asignado"}</p>
            <input type="text"  id="name" placeholder="Escribe tu  nombre" value={inputValue} onChange={(e: ChangeEvent<HTMLInputElement>)=>setInputValue(e.target.value)}/>
            <button onClick={() => setName(inputValue)}>Asignar nombre</button>
        </>
    )
    
};

export default FullName ;