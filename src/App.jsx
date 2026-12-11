import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/index.js';
import { useProfileSync, useRatingsSync } from './hooks/index.js';
import { AppRouter } from './router/index.js';
import './App.css';

export function App() {
    useProfileSync();
    useRatingsSync();

    return (
        <BrowserRouter>
            <ThemeProvider>
                <AppRouter />
            </ThemeProvider>
        </BrowserRouter>
    );
}

export default App;
