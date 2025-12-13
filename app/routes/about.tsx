import type { Route } from "./+types/about";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About — New React Router App" },
    { name: "description", content: "Learn more about this example app" },
  ];
}

export default function About() {
  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1 className="text-3xl font-semibold">About</h1>
      <p className="mt-4 leading-7 text-gray-700 dark:text-gray-200">
        This is a basic about page for the example React Router + Vite app.
      </p>
    </main>
  );
}
