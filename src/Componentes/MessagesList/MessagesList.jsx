import React from 'react'
import "./MessagesList.css"

const MessagesList = ({messages}) => {
  return (
    <div className='box-messages'>
        {
        messages.length === 0 
        ? <span className='text-default'> Aun no has Chateado, envia un mensaje para hacerlo</span>
        : messages.map(
            (message) => {
                return message.id !==50 ?
                        <div className='el'>
                            <div className='messagess'>
                                
                                <p className='message-content'>{message.content}</p>

                                <span>
                                    {
                                        message.status === "VIEWED"
                                        ? <span className='viewed'> Leido</span>
                                        : <span className='viewed'> No Leido</span>
                                    }
                                </span>
                            </div>
                        </div>
                        : 
                        <div className='yo'>

                            <div className='messagess-yo'>
                                
                                <p className='message-content-yo'>{message.content}</p>
                                <span>
                                    {
                                        message.status === "VIEWED"
                                        ? <span className='viewed'> Leido</span>
                                        : <span className='viewed'> No Leido</span>
                                    }
                                </span>
                            </div>
                        </div>
            }
        )        
        }
    </div>
  )
}

export default MessagesList