import { useState } from "react";
import HeartFull from "./Icons/HeartFull";
import HeartOutline from "./Icons/HeartOutline";

interface FavoriteButtonProps {
  id: string;
}

const FavoriteButton = ({ id }: FavoriteButtonProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleFavorite = () => {
    // Toggle the state to its opposite value (true/false)
    setIsFavorite(!isFavorite);

    // In a real application, you would also make an API call here
    // to update the favorite status on your backend server
    // or update local storage
    console.log(`Toggled favorite status for item ${id}`);
  };

  return (
    <div className="favorite">
      <button
        type="button"
        onClick={toggleFavorite}
        className="favorite-btn"
        aria-label="Toggle favorite"
      >
        {/* Conditionally render a filled heart or an empty heart icon */}
        {isFavorite ? (
          <HeartFull width={32} height={32} color={"#332a9c"} />
        ) : (
          <HeartOutline width={32} height={32} color={"#000"} />
        )}
      </button>
    </div>
  );
};

export default FavoriteButton;
