import { createContext } from 'react';

// Only the launch button moves. The chat panel stays outside page transitions.
export const ChatDock = createContext<React.RefCallback<HTMLDivElement> | null>(null);
