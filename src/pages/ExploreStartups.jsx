import { useState } from "react";
import "./ExploreStartups.css";

const startups = [
  {
    id: 1,
    name: "EcoLoop",
    category: "Sustainability",
    stage: "MVP",
    description:
      "A smart circular waste-management solution designed for campuses.",
    lookingFor: "Marketing, Operations",
    tags: ["Climate", "Campus", "Circular Economy"],
  },
  {
    id: 2,
    name: "MedBridge",
    category: "Healthcare",
    stage: "Idea",
    description:
      "Making basic healthcare guidance and access easier for students.",
    lookingFor: "Research, Product Design",
    tags: ["HealthTech", "Student Wellness"],
  },
  {
    id: 3,
    name: "SkillSpring",
    category: "Education",
    stage: "Prototype",
    description:
      "A peer-learning platform connecting students through practical skills.",
    lookingFor: "Frontend, Content",
    tags: ["EdTech", "Learning"],
  },
  {
    id: 4,
    name: "LocalLens",
    category: "Technology",
    stage: "MVP",
    description:
      "Helping people discover local businesses, creators, and experiences.",
    lookingFor: "Design, Marketing",
    tags: ["Community", "Discovery"],
  },
];

const categories = [
  "All",
  "Technology",
  "Healthcare",
  "Education",
  "Sustainability",
];

export default function ExploreStartups() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedStartup, setSelectedStartup] = useState(null);

  const filteredStartups = startups.filter((startup) => {
    const matchesCategory =
      selectedCategory === "All" ||
      startup.category === selectedCategory;

    const searchText = search.toLowerCase();
    const matchesSearch =
      startup.name.toLowerCase().includes(searchText) ||
      startup.description.toLowerCase().includes(searchText) ||
      startup.tags.some((tag) => tag.toLowerCase().includes(searchText));

    return matchesCategory && matchesSearch;
  });

  if (selectedStartup) {
    return (
      <section className="es-page">
        <button
          className="es-back-button"
          onClick={() => setSelectedStartup(null)}
        >
          ← Back to startups
        </button>

        <article className="es-detail-card">
          <div className="es-detail-top">
            <div className="es-startup-mark">
              {selectedStartup.name.slice(0, 2).toUpperCase()}
            </div>
            <span className="es-stage">{selectedStartup.stage}</span>
          </div>

          <p className="es-eyebrow">{selectedStartup.category}</p>
          <h1>{selectedStartup.name}</h1>
          <p className="es-detail-description">
            {selectedStartup.description}
          </p>

          <div className="es-detail-section">
            <h3>Areas of interest</h3>
            <div className="es-tags">
              {selectedStartup.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="es-detail-section">
            <h3>Looking for</h3>
            <p>{selectedStartup.lookingFor}</p>
          </div>

          <button
            className="es-primary-button"
            onClick={() =>
              alert("This startup interest feature will be connected later.")
            }
          >
            I'm interested
          </button>
        </article>
      </section>
    );
  }

  return (
    <section className="es-page">
      <div className="es-heading">
        <div>
          <p className="es-eyebrow">DISCOVER</p>
          <h1>Explore Startups</h1>
          <p className="es-subtitle">
            Find ideas, teams, and opportunities to be part of.
          </p>
        </div>
        <div className="es-count">
          <strong>{filteredStartups.length}</strong>
          <span>startups</span>
        </div>
      </div>

      <div className="es-toolbar">
        <label className="es-search">
          <span>⌕</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search startups or keywords..."
          />
        </label>

        <div className="es-filters" aria-label="Filter startups by category">
          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? "selected" : ""}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredStartups.length > 0 ? (
        <div className="es-grid">
          {filteredStartups.map((startup) => (
            <article className="es-card" key={startup.id}>
              <div className="es-card-top">
                <div className="es-startup-mark">
                  {startup.name.slice(0, 2).toUpperCase()}
                </div>
                <span className="es-stage">{startup.stage}</span>
              </div>

              <p className="es-eyebrow">{startup.category}</p>
              <h2>{startup.name}</h2>
              <p className="es-card-description">{startup.description}</p>

              <div className="es-tags">
                {startup.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="es-looking-for">
                <small>LOOKING FOR</small>
                <p>{startup.lookingFor}</p>
              </div>

              <button
                className="es-outline-button"
                onClick={() => setSelectedStartup(startup)}
              >
                View details <span>→</span>
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="es-empty">
          <span>⌕</span>
          <h2>No startups found</h2>
          <p>Try another search term or category.</p>
          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}