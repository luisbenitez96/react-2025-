import { mockGifs } from "./mock-data/gifs.mock";
import { CustomHeader } from "./share/components/CustomHeader";
import { SearchBar } from "./share/components/SearchBar";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { GifList } from "./share/components/GifList";
import { useState } from "react";

export const GifsApp = () => {
  const [previousTerms, setPreviousTerms] = useState(["dragon ball z"]);

  const handleTermClicked = (term: string) => {
    console.log({ term });
  };

  return (
    <>
      {/* Header */}
      <CustomHeader
        title="Buscador de Gifs"
        description="Descubre y Comparte el gif perfecto"
      />
      {/* Search */}
      <SearchBar placeholder="Buscar lo que quieras?" />

      {/* Búsquedas previas */}
      <PreviousSearches
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
      />

      {/* Gifs */}

      <GifList gifs={mockGifs} />
    </>
  );
};
