import { createContext, useContext } from 'react';

// Normal page links work locally. Supply the current URL to the original menu.
export const CurrentPath = createContext('/');
export function usePathname() { return useContext(CurrentPath); }
