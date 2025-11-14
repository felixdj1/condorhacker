import React from 'react';

// Fix: Add style property to IconProps to allow inline styling of icons.
interface IconProps {
    className?: string;
    style?: React.CSSProperties;
}

export const SendIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
  </svg>
);

export const RobotIcon: React.FC<IconProps> = ({ className, ...props }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className={className}
        {...props}
    >
        <path d="M15 8a1 1 0 100-2 1 1 0 000 2zM9 8a1 1 0 100-2 1 1 0 000 2z"></path>
        <path fillRule="evenodd" d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10zm-2 0a8 8 0 11-16 0 8 8 0 0116 0zm-3.5 4a.5.5 0 010 1h-9a.5.5 0 010-1h9z" clipRule="evenodd"></path>
    </svg>
);


export const UserIcon: React.FC<IconProps> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className={className}
    >
        <path fillRule="evenodd" d="M18.685 19.097A9.723 9.723 0 0021.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 003.065 7.097A9.716 9.716 0 0012 21.75a9.716 9.716 0 006.685-2.653zM16.5 7.5a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" clipRule="evenodd" />
    </svg>
);

export const TerminalIcon: React.FC<IconProps> = ({ className, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
        <path fillRule="evenodd" d="M4.5 3.75A1.5 1.5 0 016 2.25h12A1.5 1.5 0 0119.5 3.75v16.5A1.5 1.5 0 0118 21.75H6A1.5 1.5 0 014.5 20.25V3.75zM6.75 7.5a.75.75 0 01.75-.75h9a.75.75 0 010 1.5h-9a.75.75 0 01-.75-.75zm.75 2.25a.75.75 0 000 1.5H12a.75.75 0 000-1.5H7.5z" clipRule="evenodd" />
    </svg>
);

export const BugIcon: React.FC<IconProps> = ({ className, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
        <path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071 1.071L12 4.429V11.25a3 3 0 00-3 3v.218a3 3 0 01-2.02.946A2.25 2.25 0 005.25 18H8.5v.75a2.25 2.25 0 004.5 0V18h3.25a2.25 2.25 0 002.25-2.25 3 3 0 01-2.02-.946V14.25a3 3 0 00-3-3V4.429l.071-.072a.75.75 0 001.071-1.071l-1.5-1.5z" clipRule="evenodd" />
        <path d="M12 2.25A9.75 9.75 0 1012 21.75A9.75 9.75 0 0012 2.25zM3.75 12a8.25 8.25 0 1116.5 0 8.25 8.25 0 01-16.5 0z" />
    </svg>
);

export const ShieldIcon: React.FC<IconProps> = ({ className, ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
        <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
    </svg>
);

export const SpeakerOnIcon: React.FC<IconProps> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className={className}
    >
        <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.66 1.905H6.44l4.5 4.5c.944.945 2.56.276 2.56-1.06V4.06zM18.584 5.106a.75.75 0 011.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 01-1.06-1.06 8.25 8.25 0 000-11.668.75.75 0 010-1.06z" />
        <path d="M15.932 7.757a.75.75 0 011.061 0 6 6 0 010 8.486.75.75 0 01-1.06-1.061 4.5 4.5 0 000-6.364.75.75 0 010-1.06z" />
    </svg>
);

export const SpeakerOffIcon: React.FC<IconProps> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className={className}
    >
        <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.66 1.905H6.44l4.5 4.5c.944.945 2.56.276 2.56-1.06V4.06z" />
        <path d="M17.28 9.22a.75.75 0 00-1.06 1.06L18.94 13l-2.72 2.72a.75.75 0 101.06 1.06L20 14.06l2.72 2.72a.75.75 0 101.06-1.06L21.06 13l2.72-2.72a.75.75 0 00-1.06-1.06L20 11.94l-2.72-2.72z" />
    </svg>
);

export const StopIcon: React.FC<IconProps> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className={className}
    >
        <path fillRule="evenodd" d="M4.5 7.5a3 3 0 013-3h9a3 3 0 013 3v9a3 3 0 01-3 3h-9a3 3 0 01-3-3v-9z" clipRule="evenodd" />
    </svg>
);

export const GlobeIcon: React.FC<IconProps> = ({ className, ...props }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className={className}
        {...props}
    >
        <path d="M12.75 1.5a.75.75 0 00-1.5 0v.503a11.23 11.23 0 00-4.06 1.935A.75.75 0 006.31 4.88a9.73 9.73 0 014.94-1.652V1.5zm2.06 2.01a.75.75 0 00-1.12.825 9.733 9.733 0 013.38 2.379.75.75 0 001.033-1.09 11.23 11.23 0 00-3.293-2.114zM12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5zM4.062 6.31a.75.75 0 00-1.121-.826 11.23 11.23 0 00-1.872 3.487.75.75 0 001.359.544 9.73 9.73 0 011.696-3.132.75.75 0 00-.062-.073zM21.75 12a.75.75 0 00-.75-.75h-.506a9.735 9.735 0 01-1.63 4.94.75.75 0 001.358.545 11.231 11.231 0 001.528-4.735z" />
    </svg>
);

export const CogIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.946 1.55l-.29 1.203a1.94 1.94 0 01-1.282 1.282l-1.203.29c-.886.247-1.55.986-1.55 1.902V11.93c0 .916.664 1.655 1.55 1.902l1.203.29c.513.12.96.488 1.282 1.282l.29 1.203c.247.886.986 1.55 1.902 1.55h1.844c.916 0 1.655-.664 1.902-1.55l.29-1.203c.323-.794.77-1.162 1.282-1.282l1.203-.29c.886-.247 1.55-.986 1.55-1.902V12.07c0-.916-.664-1.655-1.55-1.902l-1.203-.29a1.94 1.94 0 01-1.282-1.282l-.29-1.203c-.247-.886-.986-1.55-1.902-1.55H11.078zM12 8.25a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5z" clipRule="evenodd" />
    </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className={className}
    >
        <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
    </svg>
);