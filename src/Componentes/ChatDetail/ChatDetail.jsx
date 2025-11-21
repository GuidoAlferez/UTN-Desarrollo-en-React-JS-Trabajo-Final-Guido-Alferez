import React from 'react'
import MessagesList from '../MessagesList/MessagesList'
import CreateNewMessage from '../../assets/CreateNewMessage/CreateNewMessage'
import './ChatDetail.css'

const ChatDetail = ({chatDetail, createNewMessage}) => {


  return (
    <div className='Chat'>
        <div className='Name-user-selected'>
            <img className="Image" width={"50px"} src={chatDetail.profile_picture} alt="imagen" />
            <h1 className='title-chatDetail'>{chatDetail.name}</h1>
        </div>
        <MessagesList messages={chatDetail.messages}/>
        <CreateNewMessage className="new-message" createNewMessage={createNewMessage}/>
    </div>
  )
}

export default ChatDetail