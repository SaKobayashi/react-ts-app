import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layouts/Layout';
import Top from './pages/Top';
import Sandbox from './pages/Sandbox';
import Game from './pages/Game';
import Quiz from './pages/Quiz';
import SimpleApi from './pages/SimpleAPI';
import TextPiP from './pages/TextPiP';
import Functions from './pages/Functions';
import { ROUTES } from './constants/routes';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path={ROUTES.TOP} element={<Top />} />
          <Route path={ROUTES.GAME} element={<Game />} />
          <Route path={ROUTES.QUIZ} element={<Quiz />} />
          <Route path={ROUTES.SIMPLE_API} element={<SimpleApi />} />
          <Route path={ROUTES.SANDBOX} element={<Sandbox />} />
          <Route path={ROUTES.TEXT_PIP} element={<TextPiP />} />
          <Route path={ROUTES.FUNCTIONS} element={<Functions />} />
          <Route path="/" element={<Navigate to={ROUTES.TOP} replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
