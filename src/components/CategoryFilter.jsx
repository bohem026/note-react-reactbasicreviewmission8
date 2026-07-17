import React from 'react';
import { Button } from 'react-bootstrap';

export default function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="d-flex flex-wrap gap-2">
      {categories.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <Button
            key={category}
            variant={isSelected ? 'primary' : 'outline-secondary'}
            className="px-3 py-2 hover-btn"
            style={{ borderRadius: '8px', textTransform: 'lowercase', fontSize: '0.95rem' }}
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'all' ? '전체' : category}
          </Button>
        );
      })}
    </div>
  );
}