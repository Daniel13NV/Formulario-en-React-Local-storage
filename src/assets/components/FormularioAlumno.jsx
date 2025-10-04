import { useState, useEffect } from 'react'

function FormularioAlumno({ agregarAlumno, alumnoEditar }) {
  const [numIne, setNumIne] = useState("")
  const [nombre, setNombre] = useState("")
  const [apellido, setApellido] = useState("")
  const [telefono, setTelefono] = useState("")
  const [correo, setCorreo] = useState("")

  // Si se va a editar un alumno, llenar los inputs
  useEffect(() => {
    if (alumnoEditar) {
      setNumIne(alumnoEditar.num_ine || "")
      setNombre(alumnoEditar.nombre || "")
      setApellido(alumnoEditar.apellido || "")
      setTelefono(alumnoEditar.telefono || "")
      setCorreo(alumnoEditar.correo || "")
    }
  }, [alumnoEditar])

  const manejarSubmit = (e) => {
    e.preventDefault()
    if (!numIne || !nombre || !apellido || !telefono || !correo) {
      alert("Por favor llena todos los campos")
      return
    }

    agregarAlumno({
      num_ine: numIne,
      nombre,
      apellido,
      telefono,
      correo
    })

    // Limpiar formulario
    setNumIne("")
    setNombre("")
    setApellido("")
    setTelefono("")
    setCorreo("")
  }

  return (
    <form className="formulario-izquierda" onSubmit={manejarSubmit}>
      <h3>{alumnoEditar ? "Editar Alumno" : "Registrar Alumno"}</h3>

      <label>Num. Ine:</label>
      <input type="text" value={numIne} onChange={(e) => setNumIne(e.target.value)} />

      <label>Nombre:</label>
      <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />

      <label>Apellido Paterno:</label>
      <input type="text" value={apellido} onChange={(e) => setApellido(e.target.value)} />

      <label>Teléfono:</label>
      <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} />

      <label>Correo:</label>
      <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />

      <button className="btn-enviar" type="submit">
        {alumnoEditar ? "Actualizar" : "Agregar"}
      </button>
      <button
        className="btn-restablecer"
        type="button"
        onClick={() => {
          setNumIne("")
          setNombre("")
          setApellido("")
          setTelefono("")
          setCorreo("")
        }}
      >
        Restablecer
      </button>
    </form>
  )
}

export default FormularioAlumno
