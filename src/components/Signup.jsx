import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Signup({ setToken }) {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const { name, email, password } = formData;
    const navigate = useNavigate();

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const res = await axios.post('/api/register', formData);
            const token = res.data.token;
            setToken(token);
            navigate('/protected');
        } catch (err) {
            alert(err.response?.data?.msg || "Signup failed");
        }
    };

    return (
        <form onSubmit={onSubmit} className="card">
            <h2 className="h2">Signup</h2>
            <div className="form-row">
                <label className="muted" htmlFor="name">Name</label>
                <input type="text" id="name" name="name" value={name} placeholder="Your Name" onChange={onChange} required />
                <label className="muted" htmlFor="email">Email</label>
                <input type="email" id="email" name="email" value={email} placeholder="your@email.com" onChange={onChange} required />
                <label className="muted" htmlFor="password">Password</label>
                <input type="password" id="password" name="password" value={password} placeholder="••••••••" onChange={onChange} required />
            </div>
            <button className="btn block" type="submit">Register</button>
        </form>
    );
}

export default Signup;