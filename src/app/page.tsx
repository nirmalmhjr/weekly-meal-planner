import RecipeCard from "@/components/receipe-card";
import RecipeList from "@/components/recipe-list";
import { Button } from "@/components/shared/Button";
import  recipes  from "@/data/recipes.json";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl p-4 lg:p-7">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1>Plan your meals this week</h1>
        <Button>Add a recipe</Button>
      </header>

      <div className="grid gap-6 lg:grid-cols-[290px_1fr_330px]">
        <section>
        <h2 className="mb-3">{recipes.length}</h2>
        <RecipeList recipes={recipes}/>
        <ul className="grid gap-2">{
          recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))
        }</ul>
        </section>
        
        <section>
        <h2 className="mb-3">Your Week</h2>
        </section>

        <section className="slef-start rounded-panel bg-accent p-5">
        <h2>Shopping List</h2>
        </section>
      </div>
    </main>

      )
}
