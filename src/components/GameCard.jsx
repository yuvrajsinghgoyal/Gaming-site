// src/components/GameCard.jsx
import React from "react";
import { motion } from "framer-motion";

const GameCard = ({ game, index = 0 }) => {
  return (
    <motion.div
      className="relative bg-black rounded-xl overflow-hidden shadow-2xl border border-yellow-500 hover:border-white transition duration-300 cursor-pointer group"
      whileHover={{ scale: 1.06 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, type: "spring", stiffness: 120 }}
    >
      {/* Poster */}
      <div className="overflow-hidden">
        <img
          src={game.image}
          alt={game.title ?? "Game poster"}
          className="w-full h-48 md:h-56 object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Details */}
      <div className="p-4">
        <h3 className="text-lg md:text-xl font-extrabold mb-1 text-yellow-400 group-hover:text-white transition-colors">
          {game.title}
        </h3>
        <p className="text-sm text-gray-300">Type: {game.type}</p>
        <p className="text-sm text-gray-300">Players: {game.players}</p>
      </div>

      {/* Soft yellow glow overlay on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.12 }}
        transition={{ duration: 0.2 }}
        style={{
          background:
            "linear-gradient(90deg, rgba(255,209,67,0.08), rgba(255,255,255,0))",
        }}
      />
    </motion.div>
  );
};

export default GameCard;
