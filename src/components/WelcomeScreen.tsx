"use client";

import { Book, Music } from "lucide-react";
import Image from "next/image";

interface WelcomeScreenProps {
  onStartClick: () => void;
  loading: boolean;
  error: string | null;
}

export default function WelcomeScreen({
  onStartClick,
  loading,
  error,
}: WelcomeScreenProps) {
  return (
    <div className="flex items-center justify-center sm:p-4">
      <div className="welcome-content max-w-2xl w-full text-center">
        <div className="welcome-icons mb-5 sm:mb-8 flex justify-center gap-8 items-center">
          <Music size={60} className="text-pink-500 animate-bounce" />
          <div className="relative">
            <Image
              src="/icon.webp"
              alt="VS"
              width={80}
              height={80}
              className="opacity-80"
            />
          </div>
          <Book size={60} className="text-amber-600 animate-bounce" />
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 welcome-title">
          Rosalía o la Biblia
        </h1>

        <p className="text-lg md:text-xl mb-3 sm:mb-4 max-w-xl mx-auto">
          ¿Podrás distinguir entre las letras de Rosalía y los versículos
          bíblicos?
        </p>

        <p className="text-sm sm:text-base mb-6 sm:mb-8 max-w-lg mx-auto">
          Pondremos a prueba tu conocimiento con frases que podrían pertenecer
          tanto a las canciones de la artista española como a las sagradas
          escrituras. ¿Estás listo para el desafío?
        </p>

        <button
          onClick={onStartClick}
          disabled={loading}
          className="btn-start-game py-4 px-8 rounded-xl font-bold text-lg transition-all hover:scale-110 shadow-lg disabled:opacity-60 disabled:cursor-wait"
        >
          {loading ? "Cargando frases..." : "¡Jugar Ahora!"}
        </button>

        {error && (
          <p role="alert" className="mt-4 text-red-400">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
