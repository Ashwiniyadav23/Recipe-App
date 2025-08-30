import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import RecipeForm from './RecipeForm';
import RecipeCard from './RecipeCard';
import './Recipes.css'; // New CSS file for recipes

function Dashboard({ token, setToken }) {
    const [userData, setUserData] = useState(null);
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingRecipe, setEditingRecipe] = useState(null); // null for add, recipe object for edit

    const navigate = useNavigate();

    const fetchUserDataAndRecipes = async () => {
        if (!token) {
            navigate('/login');
            return;
        }
        setLoading(true);
        setError('');
        try {
            // Fetch user data
            const userRes = await axios.get('/api/protected', {
                headers: { 'x-auth-token': token }
            });
            setUserData(userRes.data.user);

            // Fetch user's recipes
            const recipesRes = await axios.get('/api/recipes/me', {
                headers: { 'x-auth-token': token }
            });
            setRecipes(recipesRes.data);

        } catch (err) {
            console.error(err);
            setError(err.response?.data?.msg || 'Failed to fetch dashboard data.');
            setToken(null);
            navigate('/login');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUserDataAndRecipes();
    }, [token, navigate, setToken]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleAddOrUpdateRecipe = async (recipeData) => {
        setError('');
        try {
            if (editingRecipe) {
                // Update existing recipe
                const res = await axios.put(`/api/recipes/${editingRecipe.id}`, recipeData, {
                    headers: { 'x-auth-token': token }
                });
                setRecipes(recipes.map(r => (r.id === editingRecipe.id ? res.data : r)));
                setEditingRecipe(null); // Exit edit mode
            } else {
                // Add new recipe
                const res = await axios.post('/api/recipes', recipeData, {
                    headers: { 'x-auth-token': token }
                });
                setRecipes([...recipes, res.data]);
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.msg || 'Failed to save recipe.');
        }
    };

    const handleDeleteRecipe = async (id) => {
        setError('');
        if (window.confirm('Are you sure you want to delete this recipe?')) {
            try {
                await axios.delete(`/api/recipes/${id}`, {
                    headers: { 'x-auth-token': token }
                });
                setRecipes(recipes.filter(r => r.id !== id));
            } catch (err) {
                console.error(err);
                setError(err.response?.data?.msg || 'Failed to delete recipe.');
            }
        }
    };

    const handleToggleFavorite = async (id, isFavorite) => {
        setError('');
        try {
            const res = await axios.put(`/api/recipes/${id}`, { isFavorite }, {
                headers: { 'x-auth-token': token }
            });
            setRecipes(recipes.map(r => (r.id === id ? res.data : r)));
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.msg || 'Failed to update favorite status.');
        }
    };

    const handleLogout = () => {
        setToken(null);
        navigate('/login');
    };

    // Calculate total calories for the dashboard
    const totalCalories = useMemo(() => {
        return recipes.reduce((sum, recipe) => sum + (recipe.calories || 0), 0);
    }, [recipes]);

    if (!token) {
        return <p className="muted">Redirecting to login...</p>;
    }

    if (loading) {
        return <div className="center-text">Loading dashboard...</div>;
    }

    return (
        <div className="dashboard-page">
            <div className="dashboard-header card">
                <h2 className="h2">Welcome, {userData?.name || 'User'}!</h2>
                <p className="muted">Total Calories Across Your Recipes: <span className="highlight-calories">{totalCalories} kcal</span></p>
                <button className="btn secondary" onClick={handleLogout}>Logout</button>
            </div>

            {error && <div className="alert error">{error}</div>}

            <div className="dashboard-content">
                <div className="recipe-management-section">
                    {editingRecipe ? (
                         <RecipeForm
                            initialData={editingRecipe}
                            onSubmit={handleAddOrUpdateRecipe}
                            onCancel={() => setEditingRecipe(null)}
                            buttonText="Update Recipe"
                        />
                    ) : (
                        <RecipeForm onSubmit={handleAddOrUpdateRecipe} />
                    )}
                </div>

                <div className="recipe-list-section">
                    <h3 className="h3">Your Recipes ({recipes.length})</h3>
                    {recipes.length === 0 ? (
                        <p className="muted">You haven't added any recipes yet. Start by adding one!</p>
                    ) : (
                        <div className="recipe-grid">
                            {recipes.map(recipe => (
                                <RecipeCard
                                    key={recipe.id}
                                    recipe={recipe}
                                    onEdit={setEditingRecipe}
                                    onDelete={handleDeleteRecipe}
                                    onToggleFavorite={handleToggleFavorite}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;