import React from 'react'
import "./addNewContact.css"

const AddNewContact = ({ addNewContact }) => {
    const handleSubmitNewContacctForm = (event) =>{
        event.preventDefault()
        const formulario=event.target
        const name_value = formulario.name.value
        addNewContact(name_value)
    }

  return (
    <form  onSubmit = {handleSubmitNewContacctForm} >
        <div className='box_new_contact'>
            <label className="new-contacto" htmlFor="name">Nuevo Contacto:</label>
            <input className="input-new-user" name="name" id="name" placeholder="Ingrese Nombre" type="text" />
            <button className="button-new-contact" type='submit'>Crear</button>
        </div>
    </form>
  )
}

export default AddNewContact