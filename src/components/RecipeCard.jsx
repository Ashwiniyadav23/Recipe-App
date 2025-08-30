import React from 'react';

function RecipeCard({ recipe, onEdit, onDelete, onToggleFavorite, showActions = true, showAuthor = false }) {
    return (
        <div className="recipe-card card">
            <div className="recipe-header">
                <h4 className="recipe-title">{recipe.title}</h4>
                {showActions && (
                    <button
                        className={`favorite-btn ${recipe.isFavorite ? 'is-favorite' : ''}`}
                        onClick={() => onToggleFavorite(recipe.id, !recipe.isFavorite)}
                        title={recipe.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                    >
                        {recipe.isFavorite ? '❤️' : '🤍'}
                    </button>
                )}
            </div>
            <div className="recipe-details">
                <p><strong>Calories:</strong> {recipe.calories}</p>
                <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
                <p><strong>Instructions:</strong> {recipe.instructions}</p>
                {recipe.isPublic && <p className="public-tag">Shared with community</p>}
                {showAuthor && <p className="recipe-author muted">By: {recipe.authorName}</p>}
            </div>
            {showActions && (
                <div className="recipe-actions">
                    <button className="btn secondary" onClick={() => onEdit(recipe)}>Edit</button>
                    <button className="btn danger" onClick={() => onDelete(recipe.id)}>Delete</button>
                </div>
            )}
        </div>
    );
}

export default RecipeCard;