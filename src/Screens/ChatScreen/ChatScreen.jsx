// ACA esta el Chat que se muesta en pantalla 💻
import React, { useEffect, useState } from 'react'
import ChatList from '../../Componentes/ChatList/ChatList'
import './ChatScreen.css'
import ChatDetail from '../../Componentes/ChatDetail/ChatDetail'
import { useParams } from 'react-router'


const ChatScreen = () => {


  return (
    <div className="Page_first">
        <h1 className='Title'>ChatsFree</h1>
        {
             <ChatList />
        }
        {/*{
            loading ? <span>Cargando...</span> //si existe, entonces, mostrame el span, sino mostrame los contactos y el componente ChatList
            : contacts && <ChatList contacts={contacts}/>
        }*/}


    </div>
  )
}

export default ChatScreen