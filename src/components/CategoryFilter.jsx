import React from 'react';

const CategoryFilter = ({ selected, onSelect }) => {
  const categories = ["All", "Electronics", "Clothing", "Groceries"];

  return (
    <div className="mb-3 d-flex gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`btn btn-sm ${selected === cat ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
