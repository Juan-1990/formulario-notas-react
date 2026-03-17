import { useState } from 'react'
import "./App.css"


function App() {
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [telefono, setTelefono] = useState("");
  const [identificacion, setIdentificacion] = useState("")
  const [email, setEmail] = useState("")

  const [nivelCarrera, setNivelCarrera] = useState("")
  const [programa, setPrograma] = useState("")

  const [materia, setMateria] = useState("")

  const [nota1, setNota1] = useState("")
  const [nota2, setNota2] = useState("")
  const [nota3, setNota3] = useState("")

  const [resultado, setResultado] = useState("")

  function calcularNotaFinal() {

  const n1 = parseFloat(nota1);
  const n2 = parseFloat(nota2);
  const n3 = parseFloat(nota3);

  if (!nota1 || !nota2 || !nota3) {
  setResultado("Debe ingresar todas las notas");
  return;
}

  if (n1 < 0 || n1 > 5 || n2 < 0 || n2 > 5 || n3 < 0 || n3 > 5) {
    setResultado("Las notas deben estar entre 0 y 5");
    return;
  }

  const notaFinal = (n1 * 0.35) + (n2 * 0.35) + (n3 * 0.30);

  if (notaFinal >= 3) {
    setResultado(`Nota final: ${notaFinal.toFixed(2)} - Ganó la materia y aprobó el semestre`);
  } else {
    setResultado(`Nota final: ${notaFinal.toFixed(2)} - No aprobó la materia, debe recuperarla o repetirla`);
  }

}

  return(
    <>
    <form className='formulario'>
      <input 
      type="text" 
      placeholder="Nombre" 
      value={nombre} 
      onChange={(e) => setNombre(e.target.value)} 
      />
      <input 
      type="text" 
      placeholder="Apellidos"
      value={apellidos}
      onChange={(e) => setApellidos(e.target.value)}
      />
      <input 
      type="tel"
      placeholder="Telefono"
      value={telefono}
      onChange={(e) => setTelefono(e.target.value)}
      />
      <input 
      type="number"
      placeholder="Id"
      value={identificacion}
      onChange={(e) => setIdentificacion(e.target.value)}
      />
      <input 
      type="email"
      placeholder="Correo"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      />

      
    <select value={nivelCarrera} onChange={(e) => setNivelCarrera(e.target.value)}>
    <option value="">Seleccione</option>
    <option value="tecnico">Técnico</option>
    <option value="tecnologo">Tecnólogo</option>
    <option value="pregrado">Pregrado</option>
    <option value="postgrado">Postgrado</option>

    </select>

    <input 
    type="text"
    placeholder="Programa de Formación"
    value={programa}
    onChange={(e) => setPrograma(e.target.value)}
     />

     <input
    type="text"
    placeholder="Nombre de la materia"
    value={materia}
    onChange={(e) => setMateria(e.target.value)}
    />

    <input
    type="number"
    placeholder="Nota 1"
    value={nota1}
    onChange={(e) => setNota1(e.target.value)}
    />

    <input
    type="number"
    placeholder="Nota 2"
    value={nota2}
    onChange={(e) => setNota2(e.target.value)}
    />

    <input
    type="number"
    placeholder="Nota 3"
    value={nota3}
    onChange={(e) => setNota3(e.target.value)}
    />

    <button type="button" onClick={calcularNotaFinal}>
    Calcular nota final
    </button>
    <p>{resultado}</p>
    </form>
    </>

  )
}

export default App