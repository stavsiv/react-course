// import { useState, useEffect } from 'react'
// import { ChatInput } from './components/ChatInput';
// import { ChatMessages } from './components/ChatMessages';
// import './App.css'
// import dayjs from 'dayjs'
// import { Chatbot } from 'supersimpledev';

// const today = dayjs().format('DD-MM-YYYY');

// function App() {
//   const [chatMessages, setChatMessages] = useState([{
//     message: 'hello chatbot',
//     sender: 'user',
//     id: 'id1',
//     time: dayjs().valueOf()

//   }, {
//     message: 'Hello! How can I help you?',
//     sender: 'robot',
//     id: 'id2',
//     time: dayjs().valueOf()

//   }, {
//     message: 'can you get me todays date?',
//     sender: 'user',
//     id: 'id3',
//     time: dayjs().valueOf()

//   }, {
//     message: `Today is ${today}`,
//     sender: 'robot',
//     id: 'id4',
//     time: dayjs().valueOf()
//   }]);


//   useEffect(() => {
//     Chatbot.addResponses({
//       'hello chatbot': 'Hello! How can I help you?',
//       'can you get me todays date?': `Today is ${today}`,
//       'what is your name?': 'I am a helpful chatbot!',
//       'bye': 'Goodbye! Have a great day!'
//     });

//     localStorage.setItem('messages', JSON.stringify(chatMessages));
//   }, []);

//   return (
//     <div className="app-container">
//       <ChatMessages
//         chatMessages={chatMessages}
//       />
//       <ChatInput
//         chatMessages={chatMessages}
//         setChatMessages={setChatMessages}
//       />
//     </div>
//   );
// }

// export default App


import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput';
import { ChatMessages } from './components/ChatMessages';
import './App.css'
import dayjs from 'dayjs'
import { Chatbot } from 'supersimpledev';

const today = dayjs().format('DD-MM-YYYY');

function App() {
  const [chatMessages, setChatMessages] = useState(() => {
    const savedMessages = localStorage.getItem('messages');
    return savedMessages ? JSON.parse(savedMessages) : [{
      message: 'hello chatbot',
      sender: 'user',
      id: 'id1',
      time: dayjs().valueOf()
    }, {
      message: 'Hello! How can I help you?',
      sender: 'robot',
      id: 'id2',
      time: dayjs().valueOf()
    }, {
      message: 'can you get me todays date?',
      sender: 'user',
      id: 'id3',
      time: dayjs().valueOf()
    }, {
      message: `Today is ${today}`,
      sender: 'robot',
      id: 'id4',
      time: dayjs().valueOf()
    }];
  });

  useEffect(() => {
    Chatbot.addResponses({
      'hello chatbot': 'Hello! How can I help you?',
      'can you get me todays date?': `Today is ${today}`,
      'what is your name?': 'I am a helpful chatbot!',
      'bye': 'Goodbye! Have a great day!'
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  const handleClear = () => {
    setChatMessages([]);
    localStorage.setItem('messages', JSON.stringify([]));
  };

  return (
    <div className="app-container">
      <ChatMessages
        chatMessages={chatMessages}
      />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
        onClear={handleClear}
      />
    </div>
  );
}

export default App