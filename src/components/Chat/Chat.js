import React, { useState, useRef, useCallback } from 'react';
import './Chat.css';
import { FaPaperclip, FaRegSmile } from 'react-icons/fa';
import Picker from 'emoji-picker-react';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleSendMessage = useCallback(() => {
    if (newMessage.trim() || file) {
      setMessages(prevMessages => [
        ...prevMessages, 
        { text: newMessage, file, sent: true } // Mark as sent
      ]);
      setNewMessage('');
      setFile(null);
    }
  }, [newMessage, file]);
  

  const handleEmojiClick = useCallback((event, emojiObject) => {
    setNewMessage(prevMessage => prevMessage + emojiObject.emoji);
  }, []);

  const handleFileChange = useCallback((event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && (selectedFile.type.startsWith('image/') || selectedFile.type.startsWith('video/'))) {
      setFile(selectedFile);
    }
  }, []);

  const toggleEmojiPicker = useCallback(() => {
    setShowEmojiPicker(prevState => !prevState);
  }, []);

  const handleFileInputClick = useCallback(() => {
    fileInputRef.current.click();
  }, []);

  return (
    <div className="chat-container">
     <div className="chat-messages">
  {messages.map((msg, index) => (
    <div key={index} className={`chat-message ${msg.sent ? 'sent' : 'received'}`}>
      {msg.text && <p>{msg.text}</p>}
      {msg.file && (msg.file.type.startsWith('image/') ? (
        <img src={URL.createObjectURL(msg.file)} alt="Uploaded" className="chat-image" />
      ) : (
        <video controls className="chat-video">
          <source src={URL.createObjectURL(msg.file)} type={msg.file.type} />
        </video>
      ))}
    </div>
  ))}
</div>

      <div className="chat-input-container">
        <button className="emoji-btn" onClick={toggleEmojiPicker}>
          <FaRegSmile />
        </button>
        {showEmojiPicker && <Picker onEmojiClick={handleEmojiClick} className="emoji-picker" />}
        <input
          type="text"
          className="chat-input"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={handleFileChange}
          accept="image/*, video/*"
        />
        <button className="file-attach-btn" onClick={handleFileInputClick}>
          <FaPaperclip />
        </button>
        <button className="send-btn" onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  );
};

export default React.memo(Chat);