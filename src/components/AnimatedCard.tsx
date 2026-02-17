import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  whileHover?: boolean;
  whileTap?: boolean;
  variant?: 'elevated' | 'flat' | 'outlined';
}

const AnimatedCard = ({ 
  children, 
  className = '', 
  delay = 0,
  whileHover = true,
  whileTap = true,
  variant = 'elevated'
}: AnimatedCardProps) => {
  const variants = {
    elevated: 'bg-white shadow-xl rounded-2xl',
    flat: 'bg-gray-50 rounded-2xl',
    outlined: 'bg-white border-2 border-gray-200 rounded-2xl'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      whileHover={whileHover ? { 
        y: -4,
        scale: 1.01,
        transition: { duration: 0.2 }
      } : undefined}
      whileTap={whileTap ? { scale: 0.99 } : undefined}
      className={`${variants[variant]} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;