import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Home from './pages/Home';
import Booking from './pages/Booking';

function App() {
    return (
        <Router>
            <header className="uz-header">
                <div className="header-container">
                    <div className="logo">
                        <span role="img" aria-label="train">🚆</span>
                        <span>Укрзалізниця</span>
                    </div>
                    <nav className="header-nav">
                        <a href="/">Квитки</a>
                        <a href="#">Вокзали</a>
                        <a href="#">Допомога</a>
                    </nav>
                </div>
            </header>

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/booking/:trainId" element={<Booking />} />
                </Routes>
            </main>

            <ToastContainer position="bottom-right" autoClose={3000} />
        </Router>
    );
}

export default App;