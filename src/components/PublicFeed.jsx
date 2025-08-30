import React, { useEffect, useState } from 'react';
import axios from 'axios';
import RecipeCard from './RecipeCard';
import './Recipes.css'; // Share the same CSS

function PublicFeed() {
    const [publicRecipes, setPublicRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPublicRecipes = async () => {
            setLoading(true);
            setError('');
            try {
                const res = await axios.get('/api/recipes/public');
                setPublicRecipes(res.data);
            } catch (err) {
                console.error(err);
                setError(err.response?.data?.msg || 'Failed to fetch public recipes.');
            } finally {
                setLoading(false);
            }
        };

        fetchPublicRecipes();
    }, []);

    if (loading) {
        return <div className="center-text">Loading public feed...</div>;
    }

    return (
        <div className="public-feed-page">
            <h2 className="h2 center-text">Community Recipe Feed</h2>
            {error && <div className="alert error">{error}</div>}
            {publicRecipes.length === 0 ? (
                <p className="muted center-text">No public recipes available yet. Be the first to share one!</p>
            ) : (
                <div className="recipe-grid">
                    {publicRecipes.map(recipe => (
                        <RecipeCard key={recipe.id} recipe={recipe} showActions={false} showAuthor={true} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default PublicFeed;