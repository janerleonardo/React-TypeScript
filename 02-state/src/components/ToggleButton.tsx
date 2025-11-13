import { useState } from "react"

const ToggleButton = () =>{
    const [isActive, setIsActive] = useState<boolean>(false);

    return (
        <button onClick={()=>(setIsActive(!isActive))}>{
            isActive ? "Activo ✅" : "Inactivo ⛔"
        }</button>
    )
}

export default ToggleButton;