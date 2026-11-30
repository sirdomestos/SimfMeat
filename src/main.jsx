import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from 'react-router-dom';
import "./index.css";
import App from './App.jsx';
import { ContentProvider } from './content/ContentContext.jsx';

const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ContentProvider>
        <App />
      </ContentProvider>
    </BrowserRouter>
  </StrictMode>
);

const root = document.getElementById("root");

// На собранном сайте страница уже отрисована в HTML (пререндер) — «оживляем» её.
// В режиме разработки и на страницах без пререндера корень пустой — рисуем с нуля.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
