import React, { useState } from "react";
import GameCard from "./GameCard";

// Import images
import img1 from "../assets/escapeTheLava.jpg";
import img2 from "../assets/findTheColor.jpg";
import img3 from "../assets/redLightGreenLight.jpg";
import img4 from "../assets/sharpShooter.jpg";
import img5 from "../assets/man-wearing-vr-glasses-gaming.jpg";

const games = [
  { id: 1, title: "Escape The Lava", type: "Solo / Team", players: "1 - 6", image: img1 },
  { id: 2, title: "Find The Color", type: "Competition", players: "1 - 6", image: img2 },
  { id: 3, title: "Red Light Green Light", type: "Competition", players: "1 - 4", image: img3 },
  { id: 4, title: "Sharp Shooter", type: "Competition", players: "1 - 4", image: img4 },
  { id: 5, title: "Galaxy Runner", type: "Adventure", players: "1 - 2", image: img5 },
];

const GameGrid = ({ limit, excludeId }) => {
  const [showAll, setShowAll] = useState(false);

  // filter out featured game if excludeId is passed
  let filteredGames = excludeId
    ? games.filter((g) => g.id !== excludeId)
    : games;

  const displayedGames = showAll
    ? filteredGames
    : limit
    ? filteredGames.slice(0, limit)
    : filteredGames.slice(0, 4);

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-10 text-yellow-400 drop-shadow-lg">
        🎮 Explore Our Games
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl">
        {displayedGames.map((game, idx) => (
          <GameCard key={game.id} game={game} index={idx} />
        ))}
      </div>

      {/* Only show "View More" when limited and not showing all */}
      {!showAll && filteredGames.length > (limit || 4) && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-10 px-8 py-3 bg-yellow-500 text-black text-lg font-bold rounded-lg shadow-lg hover:scale-105 transition-all"
        >
          View More Games →
        </button>
      )}
    </div>
  );
};

export default GameGrid;
