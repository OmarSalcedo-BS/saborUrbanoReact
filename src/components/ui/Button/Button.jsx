import { motion } from 'framer-motion'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick,
  href,
  target,
  disabled = false,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
  
  const variants = {
    primary: 'bg-primary hover:bg-primary-600 text-secondary focus:ring-primary shadow-lg',
    secondary: 'bg-secondary hover:bg-secondary-700 text-primary focus:ring-secondary shadow-lg',
    accent: 'bg-accent hover:bg-accent-600 text-white focus:ring-accent shadow-lg',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-secondary focus:ring-primary shadow-lg',
    ghost: 'text-primary hover:bg-primary hover:text-secondary focus:ring-primary',
    whatsapp: 'bg-green-500 hover:bg-green-600 text-white focus:ring-green-500 shadow-lg',
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-6 py-3 md:px-8 md:py-4 text-base md:text-lg',
    xl: 'px-8 py-4 md:px-10 md:py-5 text-lg md:text-xl',
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`
  
  const MotionComponent = motion.button
  
  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        className={classes}
        whileHover={{ scale: disabled ? 1 : 1.05 }}
        whileTap={{ scale: disabled ? 1 : 0.95 }}
        {...props}
      >
        {children}
      </motion.a>
    )
  }
  
  return (
    <MotionComponent
      className={classes}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      {...props}
    >
      {children}
    </MotionComponent>
  )
}

export default Button