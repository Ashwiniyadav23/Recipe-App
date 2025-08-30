import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Protected({ token, setToken }) {
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProtectedData = async () => {
            if (!token) {
                navigate('/login');
                return;
            }
            try {
                const res = await axios.get('/api/protected', {
                    headers: {
                        'x-auth-token': token
                    }
                });
                setMessage(res.data.msg);
            } catch (err) {
                console.error(err);
                setMessage(err.response?.data?.msg || 'Failed to fetch protected data.');
                // If token is invalid, clear it and redirect to login
                setToken(null);
                navigate('/login');
            }
        };

        fetchProtectedData();
    }, [token, navigate, setToken]);

    const handleLogout = () => {
        setToken(null);
        navigate('/login');
    };

    if (!token) {
        return <p className="muted">Redirecting to login...</p>;
    }

    return (
        <div className="card protected">
            <h2 className="h2">Protected Content</h2>
            <p className="muted">{message}</p>
            <button className="btn secondary block" onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default Protected;