import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { BrowserRouter } from 'react-router';
import { AuthProvider } from './context/AuthContext.jsx';
import { InterviewProvider } from './context/InterviewContext.jsx';
import { TitleProvider } from './context/TitleContext.jsx';
import { CreditProvider } from './context/CreditContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <TitleProvider>
      <CreditProvider>
    <AuthProvider>
      <InterviewProvider>
        <App />
      </InterviewProvider>
      </AuthProvider>
      </CreditProvider>
      </TitleProvider>
    </BrowserRouter>
  </StrictMode>
);