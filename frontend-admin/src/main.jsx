import React from 'react';
import { createRoot } from 'react-dom/client'; 
import { AppRouter } from './routes/AppRouter.jsx'; 
import { AuthProvider } from './context/AuthContext.jsx';
import { BrowserRouter } from 'react-router-dom';

import './index.css'; 

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <AuthProvider> 
                <AppRouter />
            </AuthProvider>
        </BrowserRouter>
    </React.StrictMode>
);