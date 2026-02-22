// import { useRef, useEffect } from 'react'
// import { ChatMessage } from './ChatMessage';
// import { useAutoScroll } from 'supersimpledev'

// import './ChatMessages.css';

// export function ChatMessages({ chatMessages }) {
//   const chatMessagesRef = useAutoScroll([chatMessages]);

//   if (chatMessages.length === 0) {
//     return (
//       <div className="chat-messages-container" ref={chatMessagesRef}>
//         <div className="welcome-message">
//           Welcome to the chatbot project! Send a message using the textbox below.
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="chat-messages-container" ref={chatMessagesRef}>
//       {chatMessages.map((chatMessage) => (
//         <ChatMessage
//           key={chatMessage.id}
//           message={chatMessage.message}
//           sender={chatMessage.sender}
//         />
//       ))}
//     </div>
//   );
// }



import { useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css';

export function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, [chatMessages]);

  if (chatMessages.length === 0) {
    return (
      <div className="chat-messages-container" ref={chatMessagesRef}>
        <div className="welcome-message">
          Welcome to the chatbot project! Send a message using the textbox below.
        </div>
      </div>
    );
  }

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => (
        <ChatMessage
          key={chatMessage.id}
          message={chatMessage.message}
          sender={chatMessage.sender}
          time={chatMessage.time}

        />
      ))}
    </div>
  );
}