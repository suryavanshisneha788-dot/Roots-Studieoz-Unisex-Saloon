import React from 'react';
import { beautyCategoriesData } from '../../data/servicesData.js';
import { StudioCategorySection } from './StudioCategorySection.jsx';

export const BeautyCategories = () => {
  return (
    <div id="beauty-studios">
      {beautyCategoriesData.map((category, index) => (
        <StudioCategorySection
          key={category.id}
          category={category}
          index={index}
        />
      ))}
    </div>
  );
};
