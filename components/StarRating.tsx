import React, { useState } from 'react';
import StarIcon from './icons/StarIcon';

interface StarRatingProps {
  count?: number;
  value: number;
  onChange: (rating: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ count = 5, value, onChange }) => {
  const [hoverValue, setHoverValue] = useState<number | undefined>(undefined);

  const stars = Array(count).fill(0);

  const handleClick = (newValue: number) => {
    onChange(newValue);
  };

  const handleMouseOver = (newHoverValue: number) => {
    setHoverValue(newHoverValue);
  };

  const handleMouseLeave = () => {
    setHoverValue(undefined);
  };

  return (
    <div className="flex items-center justify-center space-x-2">
      {stars.map((_, index) => {
        const ratingValue = index + 1;
        return (
          <button
            type="button"
            key={ratingValue}
            onClick={() => handleClick(ratingValue)}
            onMouseOver={() => handleMouseOver(ratingValue)}
            onMouseLeave={handleMouseLeave}
            className="focus:outline-none transition-transform duration-200 ease-in-out hover:scale-110"
            aria-label={`Rate ${ratingValue} out of ${count}`}
          >
            <StarIcon
              className={`w-10 h-10 cursor-pointer transition-colors duration-200 ${
                (hoverValue || value) >= ratingValue
                  ? 'text-yellow-500'
                  : 'text-gray-300'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;