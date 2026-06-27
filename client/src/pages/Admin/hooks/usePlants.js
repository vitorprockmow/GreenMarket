import { useState } from "react";
import initialPlants from "../../../data/plants";

function usePlants() {
  const [plants, setPlants] = useState(initialPlants);

  function addPlant(newPlant) {
    const plant = {
      id: Date.now(),
      views: 0,
      ...newPlant,
    };

    setPlants((oldPlants) => [...oldPlants, plant]);
  }

  function deletePlant(id) {
    setPlants((oldPlants) =>
      oldPlants.filter((plant) => plant.id !== id)
    );
  }

  function editPlant(updatedPlant) {
    setPlants((oldPlants) =>
      oldPlants.map((plant) =>
        plant.id === updatedPlant.id ? updatedPlant : plant
      )
    );
  }

  return {
    plants,
    addPlant,
    deletePlant,
    editPlant,
  };
}

export default usePlants;