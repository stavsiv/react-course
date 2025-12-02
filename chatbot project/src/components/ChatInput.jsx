// import { useState } from 'react'
// import { Chatbot } from 'supersimpledev';
// import './ChatInput.css';


// export function ChatInput({ chatMessages, setChatMessages }) {
//   const [inputText, setInputText] = useState('');
//   const [isLoading, setIsLoading] = useState(false);

//   function saveInputText(event) {
//     setInputText(event.target.value);
//   }

//   async function handleSendMessage() {
//     if (!inputText.trim() || isLoading) return;

//     const userMessage = inputText;
//     setInputText('');

//     setChatMessages([
//       ...chatMessages,
//       {
//         message: userMessage,
//         sender: "user",
//         id: `id${Date.now()}-user`
//       }
//     ]);

//     setIsLoading(true);

//     const loadingId = `id${Date.now()}-loading`;
//     setChatMessages((prevMessages) => [
//       ...prevMessages,
//       {
//         message: "loading-spinner",
//         sender: "robot",
//         id: loadingId
//       }
//     ]);

//     const response = await Chatbot.getResponseAsync(userMessage);

//     setChatMessages((prevMessages) => {
//       const withoutLoading = prevMessages.filter(msg => msg.id !== loadingId);
//       return [
//         ...withoutLoading,
//         {
//           message: response,
//           sender: "robot",
//           id: `id${Date.now()}-robot`
//         }
//       ];
//     });

//     setIsLoading(false);
//   }

//   return (
//     <div className="chat-input-container">
//       <input
//         type="text"
//         placeholder="Type your message..."
//         value={inputText}
//         onChange={saveInputText}
//         disabled={isLoading}
//         className="chat-input"
//         onKeyDown={(event) => {
//           if (event.key === 'Enter') {
//             handleSendMessage();
//           } else if (event.key === 'Escape') {
//             setInputText('');
//           }
//         }}
//       />
//       <button
//         className="send-button"
//         onClick={handleSendMessage}
//         disabled={isLoading || !inputText.trim()}
//       >
//         Send
//       </button>
//     </div>
//   );
// }





import { useState } from 'react';
import './ChatInput.css';
import dayjs from 'dayjs';
import { Chatbot } from 'supersimpledev';

export function ChatInput({ chatMessages, setChatMessages, onClear }) {
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (inputValue.trim() === '') return;

    const newUserMessage = {
      message: inputValue,
      sender: 'user',
      id: `id${Date.now()}`,
      time: dayjs().valueOf()
    };

    setChatMessages([...chatMessages, newUserMessage]);

    // קבלת תשובה מהצ'אטבוט
    const response = Chatbot.getResponse(inputValue);

    if (response) {
      setTimeout(() => {
        const newBotMessage = {
          message: response,
          sender: 'robot',
          id: `id${Date.now()}-bot`,
          time: dayjs().valueOf()
        };
        setChatMessages(prev => [...prev, newBotMessage]);
      }, 500);
    }

    setInputValue('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="chat-input-container">
      <input
        type="text"
        placeholder="Send a message to Chatbot"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
        className="chat-input"
      />
      <button onClick={handleSend} className="send-button">
        Send
      </button>
      <button onClick={onClear} className="clear-button">
        Clear
      </button>
    </div>
  );
}