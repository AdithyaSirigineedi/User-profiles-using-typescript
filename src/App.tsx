// import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import ResponsiveAppBar from './components/navbar.tsx';
import ProfileCards from './components/profileCards.tsx';
import EventsPage from './components/events.tsx';
import AboutPage from './components/about.tsx';
import ContactPage from './components/contact.tsx';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProfileCards />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
