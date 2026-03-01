import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react'; // Import a nice icon

function Home() {
  const navigate = useNavigate();

  const createNewRoom = () => {
    const newRoomId = uuidv4();
    navigate(`/room/${newRoomId}`);
  };

  // Animation variants for a staggered entrance effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delay each child's animation
        delayChildren: 0.3,   // Initial delay before starting
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <div style={{
      height: '100vh',
      width: '100vw',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      // A richer, darker background with a subtle radial gradient
      background: 'radial-gradient(circle at center, #1a1a1a 0%, #0a0a0a 100%)',
      color: 'white',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif", // Modern font stack
      overflow: 'hidden',
    }}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          textAlign: 'center',
          maxWidth: '700px',
          padding: '0 20px',
        }}
      >
        {/* Animated Icon */}
        <motion.div variants={itemVariants} style={{ marginBottom: '24px', display: 'inline-block' }}>
          <div style={{ padding: '16px', borderRadius: '50%', background: 'rgba(79, 70, 229, 0.1)' }}>
            <Code2 size={48} color="#6366f1" />
          </div>
        </motion.div>

        {/* Animated Title with Gradient Text */}
        <motion.h1
          variants={itemVariants}
          style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            marginBottom: '16px',
            letterSpacing: '-0.02em',
            // Beautiful gradient text effect
            background: 'linear-gradient(to right, #ffffff, #a5a5a5)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Code Snippet Sharing
        </motion.h1>

        {/* Animated Subtitle */}
        <motion.p
          variants={itemVariants}
          style={{
            color: '#a1a1aa',
            fontSize: '1.25rem',
            lineHeight: '1.6',
            marginBottom: '48px',
          }}
        >
          Real-time collaboration made simple. Create a room in seconds and share the link to start coding together instantly.
        </motion.p>

        {/* Animated Button with Hover Effect */}
        <motion.div variants={itemVariants}>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px -10px rgba(99, 102, 241, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            onClick={createNewRoom}
            style={{
              padding: '16px 40px',
              fontSize: '1.125rem',
              fontWeight: '600',
              cursor: 'pointer',
              // Gradient button background
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              outline: 'none',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            }}
          >
            Create New Snippet Room
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Home;