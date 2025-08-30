import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, NavLink } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import Dashboard from './components/Dashboard'; // Renamed Protected to Dashboard
import PublicFeed from './components/PublicFeed'; // New component
import './App.css'; // Global app styles
import './components/Recipes.css'; // Styles for recipe features

function App() {
    const [token, setToken] = useState(localStorage.getItem('token'));

    const handleSetToken = (newToken) => {
        setToken(newToken);
        if (newToken) {
            localStorage.setItem('token', newToken);
        } else {
            localStorage.removeItem('token');
        }
    };

    return (
        <Router>
            <div className="app">
                <nav>
                    <ul className="nav-links">
                        <li>
                            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
                        </li>
                        {!token && (
                            <>
                                <li>
                                    <NavLink to="/signup" className={({ isActive }) => isActive ? 'active' : ''}>Signup</NavLink>
                                </li>
                                <li>
                                    <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>Login</NavLink>
                                </li>
                            </>
                        )}
                        {token && (
                            <>
                                <li>
                                    <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>My Recipes</NavLink>
                                </li>
                            </>
                        )}
                        <li>
                            <NavLink to="/public-feed" className={({ isActive }) => isActive ? 'active' : ''}>Public Feed</NavLink>
                        </li>
                    </ul>
                </nav>

                <hr style={{ borderColor: 'rgba(255,255,255,0.05)', margin: '20px 0' }} />

                <Routes>
                    <Route path="/" element={<div className="home-page"><h2 className="h2">Welcome to the Recipe App!</h2><p className="muted">Manage your personal recipe collection and share with the community.</p></div>} />
                    <Route path="/signup" element={<Signup setToken={handleSetToken} />} />
                    <Route path="/login" element={<Login setToken={handleSetToken} />} />
                    <Route path="/dashboard" element={<Dashboard token={token} setToken={handleSetToken} />} /> {/* Changed from /protected to /dashboard */}
                    <Route path="/public-feed" element={<PublicFeed />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;