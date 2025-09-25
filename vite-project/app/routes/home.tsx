import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {
  return <main>
    <section className="main-section">
      <div>
        <h1>Track Your Application & Resume Ratings</h1>
      </div>
    </section>
  </main>
}
