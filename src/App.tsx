import React, { useMemo, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import PlantList from "./components/PlantList";
import PlantForm from "./components/PlantForm";
import PlantCard from "./components/PlantCard";
import PeopleDropdown from "./components/PeopleDropdown";
import { type Plant, type Difficulty } from "./types";

const initialPlants: Plant[] = [
  {
    id: 1,
    name: "Snake Plant",
    scientificName: "Sansevieria trifasciata",
    difficulty: "Easy",
    light: "Low",
    water: "Low",
    rarity: "Common",
    description: "A very hardy houseplant.",
  },
];

const App: React.FC = () => {
  const [plants, setPlants] = useState<Plant[]>(initialPlants);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(
    initialPlants[0] || null
  );
  const [searchText, setSearchText] = useState("");
  const [difficultyFilter, setDifficultyFilter] =
    useState<"All" | Difficulty>("All");
  const [successMessage, setSuccessMessage] = useState("");

  const handleAdd = (plantWithoutId: Omit<Plant, "id">) => {
    const nextId = plants.length ? Math.max(...plants.map((p) => p.id)) + 1 : 1;
    const newPlant: Plant = { ...plantWithoutId, id: nextId };
    setPlants((prev) => [...prev, newPlant]);
    setSelectedPlant(newPlant);
    setSuccessMessage("Plant added successfully.");
    setTimeout(() => setSuccessMessage(""), 2000);
  };

  const handleDelete = (id: number) => {
    setPlants((prev) => prev.filter((p) => p.id !== id));
    if (selectedPlant?.id === id) {
      setSelectedPlant(null);
    }
  };

  const handleResetFilters = () => {
    setSearchText("");
    setDifficultyFilter("All");
  };

  const filteredPlants = useMemo(() => {
    return plants.filter((p) => {
      const matchesName = p.name
        .toLowerCase()
        .includes(searchText.toLowerCase());
      const matchesDifficulty =
        difficultyFilter === "All" || p.difficulty === difficultyFilter;
      return matchesName && matchesDifficulty;
    });
  }, [plants, searchText, difficultyFilter]);

  return (
    <>
      <Header />

      <Banner>
        <h2 className="mb-0 text-center">
          <span style={{ textDecoration: "underline", textDecorationColor: "green" }}>W</span>
          elcome to your Mini Nursery
        </h2>
        <small className="d-block text-center">
          Manage your plant collection with efficiency and effortlessly.
        </small>
      </Banner>

      <main className="container mb-4">
        {successMessage && (
          <div className="alert alert-success">{successMessage}</div>
        )}

        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card mb-3">
              <div className="card-body">
                <h5 className="card-title">Plants</h5>

                <div className="mb-2">
                  <input
                    className="form-control"
                    placeholder="Search by name..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                  />
                </div>


                <PlantList
                  plants={filteredPlants}
                  selectedId={selectedPlant?.id ?? null}
                  onSelect={(plant) => setSelectedPlant(plant)}
                />

                
              </div>
            </div>

            <PeopleDropdown />

            <div className="mb-2">
                  <select
                    className="form-select"
                    value={difficultyFilter}
                    onChange={(e) =>
                      setDifficultyFilter(e.target.value as "All" | Difficulty)
                    }
                  >
                    <option value="All">All</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                <button
                  className="btn btn-outline-secondary btn-sm mb-3"
                  type="button"
                  onClick={handleResetFilters}
                >
                  Reset Filters
                </button>
          </div>

          <div className="col-md-8 mb-3">
            <PlantForm onAdd={handleAdd} />
            <PlantCard plant={selectedPlant} onDelete={handleDelete} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default App;
