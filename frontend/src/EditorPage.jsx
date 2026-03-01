import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import Editor from '@monaco-editor/react';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { Copy, Download, Users, Moon, Sun } from 'lucide-react'; // Added new icons

const socket = io('https://code-snippet-35t7.onrender.com', {
  transports: ['websocket'],
  secure: true
});

function EditorPage() {
  const { roomId } = useParams(); 
  
  const [code, setCode] = useState(`// Welcome to room: ${roomId}\n// Share this URL with a friend to code together!`);
  const [language, setLanguage] = useState('javascript');
  const [theme, setTheme] = useState('vs-dark'); // Theme State
  const [userCount, setUserCount] = useState(1); // User Count State
  
  const isUpdatingFromServer = useRef(false);

  useEffect(() => {
    socket.emit('join-room', roomId);

    socket.on('code-update', (newCode) => {
      isUpdatingFromServer.current = true; 
      setCode(newCode); 
    });

    // Listen for user count updates from the server
    socket.on('user-count', (count) => {
      setUserCount(count);
    });

    return () => {
      socket.off('code-update');
      socket.off('user-count');
    };
  }, [roomId]);

  const handleEditorChange = (value) => {
    if (!isUpdatingFromServer.current) {
      socket.emit('code-change', { roomId, code: value });
    }
    setCode(value);
    isUpdatingFromServer.current = false; 
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Room link copied to clipboard!', {
      style: { borderRadius: '10px', background: '#333', color: '#fff' },
    });
  };

  // Feature: Download Code
  const downloadCode = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Added 'plaintext: "txt"' to the mapping
    const extensions = { python: 'py', javascript: 'js', java: 'java', cpp: 'cpp', html: 'html', plaintext: 'txt' };
    const extension = extensions[language] || 'txt';
    
    link.download = `snippet-${roomId}.${extension}`;
    link.click();
    toast.success('File downloaded!');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
      style={{ height: '100vh', width: '100vw', backgroundColor: theme === 'vs-dark' ? '#1e1e1e' : '#f5f5f5', display: 'flex', flexDirection: 'column', transition: 'background-color 0.3s' }}
    >
      <Toaster position="top-right" />

      {/* Top Navbar */}
      <motion.div 
        initial={{ y: -50 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 100, damping: 15 }}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', backgroundColor: theme === 'vs-dark' ? '#252526' : '#ffffff', borderBottom: `1px solid ${theme === 'vs-dark' ? '#333' : '#ddd'}`, transition: 'background-color 0.3s' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <h3 style={{ color: theme === 'vs-dark' ? 'white' : '#333', margin: 0, fontFamily: 'sans-serif' }}>
            Code Snippet Platform
          </h3>
          {/* Feature: Live User Counter */}
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px', backgroundColor: '#10b981', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
            <Users size={14} /> {userCount} Online
          </span>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          
          {/* Feature: Theme Toggle */}
          <button 
            onClick={() => setTheme(theme === 'vs-dark' ? 'light' : 'vs-dark')}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px', backgroundColor: 'transparent', color: theme === 'vs-dark' ? '#aaa' : '#555', border: 'none', cursor: 'pointer' }}
          >
            {theme === 'vs-dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '5px', backgroundColor: theme === 'vs-dark' ? '#3c3c3c' : '#eee', color: theme === 'vs-dark' ? 'white' : '#333', border: `1px solid ${theme === 'vs-dark' ? '#555' : '#ccc'}`, outline: 'none', cursor: 'pointer' }}
          >
            {/* Added Plain Text Option Here */}
            <option value="plaintext">Plain Text</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
            <option value="html">HTML/CSS</option>
          </select>

          {/* Feature: Download Button */}
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={downloadCode}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 15px', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            <Download size={16} /> Download
          </motion.button>

          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={copyToClipboard}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 15px', backgroundColor: '#6366f1', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            <Copy size={16} /> Copy Link
          </motion.button>
        </div>
      </motion.div>

      {/* The Editor */}
      <div style={{ flexGrow: 1 }}>
        <Editor
          height="100%"
          theme={theme}
          language={language}
          value={code}
          onChange={handleEditorChange}
        />
      </div>
    </motion.div>
  );
}

export default EditorPage;