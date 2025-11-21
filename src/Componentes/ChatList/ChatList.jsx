// ACA estan todos los CHATS de CADA CONTACTO 💻
import React, { useEffect, useState } from 'react'
import { getContacts } from '../../services/contactService'
import { Link, useParams } from 'react-router'
import AddNewContact from '../AddNewContact/AddNewContact'
import ChatDetail from '../ChatDetail/ChatDetail'
import './ChatList.css'

const ChatList = () => {
const [contacts, setContacts] = useState (null)
const [loading,setLoading] = useState (false)
const [error, setError] = useState(null)
const [chatDetail,setChatDetail]= useState (null)
const {chat_id} = useParams ()

function loadContacts () {
    setLoading(true)
    setTimeout(
        ()=> {
            const contacts = getContacts()
            setContacts(contacts)
            setLoading(false)
        },
        1100
    )
}


function addNewContact(name){
    const new_contact={
        id: contacts.length +1,
        user_id: Number(contacts.length) +1 ,
        name:name,
        profile_picture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3l2JVlSEF6TSpokHuGxFfqc7gkcQZNqKCVlS05XEyc81MunSIQkvlDFaFp1pX4H1PoXQ&usqp=CAU",
        last_connection: "Conectado",
        is_connected: true,
        messages: [

        ]
    }
    setContacts(
        (prev_state) => {
            return [...prev_state, new_contact]
            
        }
    )
}

function createNewMessage(message){
    const new_message={
        id: 50 ,
        content: message,
        author_id: 50, //Aca iria mi id
        author_name:"Guido",
        created_at : "Hoy",
        status: "VIEWED"
    }
    setContacts(
        (prev_state)=>{
            return prev_state.map(
                (chat)=>{
                    if(Number(chat.id) === Number(chat_id)){
                        chat.messages = [...chat.messages, new_message]
                    }
                    console.log(chat.messages)
                    return chat 
                }
            )
            //prev_state.map (contact => contact.id === Number (chat_id)?{...contact,messages: [...contact.messages,new_message]}:contact)
        }
    )
    setTimeout(
        sendAutomaticMessage,
        1500
    )
}

function sendAutomaticMessage(){
    const new_message={
        id: chatDetail.messages.lenght +1 ,
        content: "Tu mesaje fue recibido",
        author_id: chatDetail.user_id, 
        author_name:chatDetail.name,
        created_at : "Hoy",
        status: "VIEWED"
    }
    setContacts(
        (prev_state)=>{
            return prev_state.map(
                (chat)=>{
                    if(Number(chat.id) === Number(chat_id)){
                        chat.messages = [...chat.messages,new_message]
                    }
                    return chat
                }
            )
            //prev_state.map (contact => contact.id === Number (chat_id)?{...contact,messages: [...contact.messages,new_message]}:contact)
        }
    )
}

// BUSCAR (ID) ------------------------------------------------------------------------------------------------------------------------->
function loadChatDetail (){
    if(contacts && chat_id) { // si existe chat_id entonces encontrar en la lista de contactos: algun "contacto" con el mismo id que el que se busca 
        const chatDetail = contacts.find (contact => Number (contact.id) === Number(chat_id))
        setChatDetail(chatDetail) //imboco el "setChatDeail" y paso el chat seleccionado
    }
}

// RENDERIZADO ------------------------------------------------------------------------------------------------------------------------->
useEffect(
    loadContacts,
    []
)
useEffect( //Use Effect va a llmar a la funcion "loadChatDetail" cada vez que el "chat_id cambie"
    loadChatDetail,
    [chat_id,contacts]
)
//--------------------------------------------------------------------------------------------------------------------------------------->
  return (
    <div className='two-components'>
        <div className="ChatList">
            <div>

                { loading ? <span>Cargando...</span> 
                : contacts && contacts.map(
                        (contact) => {
                            return (
                                <Link className='Contacts' to={"/chat/" + contact.id} key={contact.id}>
                                        <img className="Image" width={"50px"} src={contact.profile_picture} alt="imagen" />
                                        <div className='Contacts-2'>
                                            <h2 className='Name-contacts'>{contact.name}</h2>
                                            {

                                            contact.last_connection !== "Conectado"
                                            ?
                                            <span className='conection'>Ultima conexion: {contact.last_connection}</span>
                                            :
                                            <span className='conection_ok'>{contact.last_connection}</span>
                                            }
                                        </div>
                                </Link>
                            )
                        }
                    ) 
                }
            </div>
            <div>
                <AddNewContact className="addNewContact" addNewContact = {addNewContact} />
            </div>

        </div>

        <div className='ChatDetail'>
            {chatDetail && chat_id ?
                <ChatDetail chatDetail = {chatDetail} createNewMessage={createNewMessage}/>
            :
                <span className='chat-no-selected'> Selecciona un contacto para Chatear</span>
            }
        </div>
    </div>
  )
}

export default ChatList