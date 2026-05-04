import { useEffect, useState } from "react";

export default function App() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://api.freeapi.app/api/v1/public/meals")
      .then((res) => res.json())
      .then((data) => {
        setMeals(data?.data?.data || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch meals");
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
      <div className="w-10 h-10 border-2 border-[#333] border-t-white rounded-full animate-spin" />
      <p className="text-[#444] text-xs tracking-[0.2em] uppercase">Fetching meals...</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-3">
      <span className="text-white text-3xl">✕</span>
      <p className="text-[#555] text-xs tracking-[0.15em] uppercase">{error}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-14 font-[DM_Sans]">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-14">
        <p className="text-[0.65rem] tracking-[0.3em] uppercase text-[#333] mb-3">Recipes</p>
        <div className="flex items-end justify-between border-b border-[#1a1a1a] pb-6">
          <h1 className="font-[Bebas_Neue] text-5xl md:text-7xl text-white tracking-wider leading-none">
            Meals
          </h1>
          <span className="text-[#2a2a2a] font-light text-sm mb-1">{meals.length} meals</span>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {meals.map((meal) => {
          const m = meal.meals?.[0] ?? meal;
          return (
            <div
              key={meal.id ?? m.idMeal}
              className="group bg-[#111] border border-[#1f1f1f] rounded-sm overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-[#3a3a3a] flex flex-col"
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={m.strMealThumb}
                  alt={m.strMeal}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-90"
                />
                <div className="absolute bottom-0 left-0 right-0 h-10  from-[#111] to-transparent" />

                {/* Category badge */}
                {m.strCategory && (
                  <span className="absolute top-3 left-3 text-[9px] font-medium tracking-[0.18em] uppercase text-black bg-white px-2.5 py-1 rounded-2xl">
                    {m.strCategory}
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="px-4 pt-4 pb-5 flex flex-col flex-1">
                <div className="w-6 h-px bg-[#2a2a2a] mb-3" />

                <h2 className="font-[Bebas_Neue] text-xl tracking-wider text-[#f0f0f0] leading-tight line-clamp-2">
                  {m.strMeal}
                </h2>

                <p className="text-[0.72rem] font-light text-[#555] mt-1.5 tracking-wide">
                  {m.strArea ? `${m.strArea} Cuisine` : "International"}
                </p>

                {/* Instructions preview */}
                {m.strInstructions && (
                  <p className="text-[0.72rem] font-light text-[#444] mt-3 leading-relaxed line-clamp-3">
                    {m.strInstructions}
                  </p>
                )}

                <div className="mt-auto pt-4 border-t border-[#1c1c1c] flex items-center justify-between">
                  {/* Tags */}
                  {m.strTags ? (
                    <div className="flex flex-wrap gap-1.5">
                      {m.strTags.split(",").slice(0, 2).map((tag) => (
                        <span
                          key={tag.trim()}
                          className="text-[0.6rem] tracking-[0.12em] uppercase text-[#333] border border-[#1f1f1f] px-2 py-0.5 rounded-sm"
                        >
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  ) : <span />}

                  {m.strYoutube && (
                    <a
                      href={m.strYoutube}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[0.6rem] tracking-[0.12em] uppercase text-[#2a2a2a] hover:text-white transition-colors duration-200"
                    >
                      ▶ Watch
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-[#111] flex justify-center">
        <p className="text-[0.6rem] tracking-[0.25em] uppercase text-[#222]">Meals Library — FreeAPI</p>
      </div>

    </div>
  );
}