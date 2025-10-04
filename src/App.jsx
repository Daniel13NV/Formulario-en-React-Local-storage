import { useState } from 'react'
import './App.css'
import FormularioAlumno from './assets/components/FormularioAlumno.jsx'

function App() {
  const [estudiantes, setEstudiantes] = useState([])
  const [editIndex, setEditIndex] = useState(null)

  const agregarAlumno = (alumno) => {
    if (editIndex !== null) {
      // Editar estudiante existente
      const nuevos = [...estudiantes]
      nuevos[editIndex] = alumno
      setEstudiantes(nuevos)
      setEditIndex(null)
    } else {
      // Agregar nuevo estudiante
      setEstudiantes([...estudiantes, alumno])
    }
  }

  const borrarAlumno = (index) => {
    setEstudiantes(estudiantes.filter((_, i) => i !== index))
    if (editIndex === index) setEditIndex(null)
  }

  const editarAlumno = (index) => {
    setEditIndex(index)
  }

  return (
    <div className="contenedor-principal">
      <div className="recuadro-formulario">
        <FormularioAlumno
          agregarAlumno={agregarAlumno}
          alumnoEditar={editIndex !== null ? estudiantes[editIndex] : null}
        />
      </div>
      <div className="recuadro-lista">
        <h3>Lista de Estudiantes</h3>
        <div className="tabla-wrapper">
          <table className="tabla-estudiantes">
            <thead>
              <tr>
                <th>Num. Ine</th>
                <th>Nombre</th>
                <th>Apellido Paterno</th>
                <th>Teléfono</th>
                <th>Correo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {estudiantes.map((alumno, index) => (
                <tr key={index}>
                  <td>{alumno.num_ine}</td>
                  <td>{alumno.nombre}</td>
                  <td>{alumno.apellido}</td>
                  <td>{alumno.telefono}</td>
                  <td>{alumno.correo}</td>
                  <td>
                    <button className="btn-editar" onClick={() => editarAlumno(index)}>Editar</button>
                    <button className="btn-borrar" onClick={() => borrarAlumno(index)}>Borrar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default App
