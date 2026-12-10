import React from 'react';
import { useNavigate } from 'react-router-dom';
import './GameCatalog.css';

interface GameCatalogProps {
  branch: string;
  tableId: string;
}

const GameCatalog: React.FC<GameCatalogProps> = ({ branch, tableId }) => {
  const navigate = useNavigate();

  return (
    <main className="game-catalog-page">
      <button
        className="game-catalog-back"
        type="button"
        onClick={() => navigate(`/table/${encodeURIComponent(branch)}/${tableId}`)}
      >
        ← Назад к вызову персонала
      </button>
      <iframe
        className="game-catalog-frame"
        src="/games/catalog.html"
        title="Каталог игр DUNGEON"
      />
    </main>
  );
};

export default GameCatalog;
