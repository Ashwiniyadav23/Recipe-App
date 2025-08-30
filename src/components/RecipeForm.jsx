import React, { useState, useEffect, useRef } from 'react';

function RecipeForm({ initialData = {}, onSubmit, onCancel, buttonText = 'Add Recipe' }) {
    const [formData, setFormData] = useState({
        title: '',
        ingredients: '',
        instructions: '',
        calories: '',
        isPublic: false,
        ...initialData
    });

    const lastInitialJsonRef = useRef(JSON.stringify(initialData));

    useEffect(() => {
        let nextJson;
        try {
            nextJson = JSON.stringify(initialData);
        } catch (e) {
            if (lastInitialJsonRef.current === initialData) {
                return;
            }
            lastInitialJsonRef.current = initialData;
            setFormData({
                title: initialData.title || '',
                ingredients: initialData.ingredients || '',
                instructions: initialData.instructions || '',
                calories: initialData.calories || '',
                isPublic: initialData.isPublic || false
            });
            return;
        }

        if (nextJson !== lastInitialJsonRef.current) {
            lastInitialJsonRef.current = nextJson;
            setFormData({
                title: initialData.title || '',
                ingredients: initialData.ingredients || '',
                instructions: initialData.instructions || '',
                calories: initialData.calories || '',
                isPublic: initialData.isPublic || false
            });
        }
    }, [initialData]);

    const { title, ingredients, instructions, calories, isPublic } = formData;

    const onChange = e => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData(prev => ({ ...prev, [e.target.name]: value }));
    };

    const handleSubmit = e => {
        e.preventDefault();
        onSubmit(formData);

        if (!initialData.id) {
            // Clear form only if adding new recipe
            setFormData({
                title: '',
                ingredients: '',
                instructions: '',
                calories: '',
                isPublic: false
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="recipe-form card">
            <h3 className="h3">{initialData.id ? 'Edit Recipe' : 'Add New Recipe'}</h3>
            
            <div className="form-row">
                <label htmlFor="title">Title</label>
                <input 
                    type="text" 
                    id="title" 
                    name="title" 
                    value={title} 
                    onChange={onChange} 
                    placeholder="Recipe Title" 
                    required 
                />
            </div>

            <div className="form-row">
                <label htmlFor="ingredients">Ingredients (comma-separated)</label>
                <textarea 
                    id="ingredients" 
                    name="ingredients" 
                    value={ingredients} 
                    onChange={onChange} 
                    placeholder="Flour, Sugar, Eggs..." 
                    required 
                    rows="3"
                ></textarea>
            </div>

            <div className="form-row">
                <label htmlFor="instructions">Instructions</label>
                <textarea 
                    id="instructions" 
                    name="instructions" 
                    value={instructions} 
                    onChange={onChange} 
                    placeholder="Step 1: Mix... Step 2: Bake..." 
                    required 
                    rows="5"
                ></textarea>
            </div>

            <div className="form-row">
                <label htmlFor="calories">Calories (per serving)</label>
                <input 
                    type="number" 
                    id="calories" 
                    name="calories" 
                    value={calories} 
                    onChange={onChange} 
                    placeholder="e.g., 350" 
                    required 
                    min="0" 
                />
            </div>

            <div className="form-row checkbox-row">
                <input 
                    type="checkbox" 
                    id="isPublic" 
                    name="isPublic" 
                    checked={isPublic} 
                    onChange={onChange} 
                />
                <label htmlFor="isPublic">Share with community (Public)</label>
            </div>

            <div className="form-actions">
                <button type="submit" className="btn">{buttonText}</button>
                {onCancel && (
                    <button type="button" className="btn secondary" onClick={onCancel}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default RecipeForm;
