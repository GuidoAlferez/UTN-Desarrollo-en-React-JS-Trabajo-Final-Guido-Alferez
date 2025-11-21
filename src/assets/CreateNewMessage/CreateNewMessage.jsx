import React from 'react'
import "./CreateNewMessage.css"
const CreateNewMessage = ({createNewMessage}) => {
    const handleSubmit = (event) =>{
        event.preventDefault()
        const formulario= event.target
        const message_value = formulario.message.value
        createNewMessage (message_value)
        formulario.reset()
    }

    
    return (
      <form className="box-message" onSubmit ={handleSubmit}>
        <div>
            <label htmlFor="message"></label>
            <input name="message" id="message" placeholder='Escribe un mensaje'></input>
        </div>
        <button id="button" className="send-message" type="submit"> Enviar</button>
    </form>
  )
}

export default CreateNewMessage