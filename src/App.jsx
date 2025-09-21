import React from "react";
import { motion } from "framer-motion";
import GameGrid from "./components/GameGrid";
import img1 from "./assets/escapeTheLava.jpg"; // Featured game poster


function App() {
  const featuredGame = {
    title: "Escape The Lava",
    type: "Solo / Team",
    players: "1 - 6",
    description: "Race against time and survive the rising lava in this thrilling adventure.",
    image: img1,
  };

  return (
    <motion.div
      className="min-h-screen bg-black text-white flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* 🔹 Header */}
      <header className="w-full bg-yellow-500 text-black py-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide">
            ⚡ GameZone
          </h1>
          <nav className="space-x-6 text-lg font-semibold">
            <a href="#hero" className="hover:text-white transition">Home</a>
            <a href="#games" className="hover:text-white transition">Games</a>
            <a href="#about" className="hover:text-white transition">About</a>
          </nav>
        </div>
      </header>

      {/* 🔹 Hero Section */}
      <section
        id="hero"
        className="flex flex-col md:flex-row items-center justify-center gap-10 px-8 py-16 bg-gradient-to-r from-black via-gray-900 to-black"
      >
        <motion.img
          src={featuredGame.image}
          alt={featuredGame.title}
          className="w-full md:w-1/2 rounded-2xl shadow-2xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          whileHover={{ scale: 1.05 }}
        />
        <motion.div
          className="md:w-1/2 space-y-6"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-yellow-400 drop-shadow-lg">
            {featuredGame.title}
          </h2>
          <p className="text-gray-300 text-lg">{featuredGame.description}</p>
          <p className="text-sm text-gray-400">Type: {featuredGame.type}</p>
          <p className="text-sm text-gray-400">Players: {featuredGame.players}</p>
          <motion.button
            className="mt-6 px-6 py-3 bg-yellow-500 text-black font-bold rounded-xl shadow-lg hover:bg-yellow-400 hover:scale-105 transition-all"
            whileTap={{ scale: 0.95 }}
          >
            Play Now
          </motion.button>
        </motion.div>
      </section>

      {/* 🔹 Game Grid (show 3 games below hero) */}
      <section id="games" className="px-6 py-16">
        <GameGrid limit={3} />
      </section>
    </motion.div>
  );
}

export default App;

