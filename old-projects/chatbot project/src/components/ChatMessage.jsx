import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import UserProfileImage1 from '../assets/profile-1.jpg';
import './ChatMessage.css';
// import { loadingSpinner } from '../assets/loading-spinner.gif';

import dayjs from 'dayjs';

import loadingSpinner from '/src/assets/loading-spinner.gif?import';
function MyComponent() {
  return <img src={loadingSpinner} alt="Loading" />;
}


export function ChatMessage({ message, sender, time }) {

  const formattedTime = dayjs(time).format('h:mma');

  return (
    <div className={sender === "user" ? 'chat-message-user' : 'chat-message-robot'}>
      {sender === 'robot' && (
        <img
          src={RobotProfileImage}
          className="chat-message-profile"
        />

      )}
      <div className="chat-message-text">
        {message === "loading-spinner" ? (
          <img
            src={loadingSpinner}
            className="loading-spinner"
          />
        ) : (
          <>
            {message}
            <div className="chat-message-time">{formattedTime}</div>
          </>
        )}
      </div>
      {
        sender === 'user' && (
          <img
            src={UserProfileImage1}
            className="chat-message-profile"
          />
        )
      }
    </div >
  );
}

// Custom Hook - useAutoScroll
function useAutoScroll(dependencies) {
  const ref = useRef(null);

  useEffect(() => {
    const containerElm = ref.current;
    if (containerElm) {
      containerElm.scrollTop = containerElm.scrollHeight;
    }
  }, dependencies);

  return ref;
}