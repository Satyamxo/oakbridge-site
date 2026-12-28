import { categories, updates, makeId } from "./criteria.js";

function HomePage() {
  return (
    <>
      <h1 className="text-4xl font-bold">Mortgages for intermediaries</h1>
      <p className="my-4">Read our residential lending criteria before you apply.</p>
      <a href="/lending-criteria/" className="inline-block rounded bg-teal-800 px-5 py-3 text-white">
        View lending criteria
      </a>
    </>
  );
}

function CriteriaListPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Lending criteria</h1>
      <ul className="criteria-links my-6 grid gap-4 md:grid-cols-3">
        {categories.map((category) => (
          <li key={category.slug} className="rounded border bg-white p-4">
            <a href={`/lending-criteria/${category.slug}/`} className="font-bold text-teal-800 underline">
              {category.title}
            </a>
            <p className="mt-2 text-sm">{category.intro}</p>
          </li>
        ))}
      </ul>

      <h2 className="text-2xl font-bold">Recently updated</h2>
      <ul className="recent-updates my-4 list-disc pl-6">
        {updates.map((update) => (
          <li key={update}>{update}</li>
        ))}
      </ul>
    </>
  );
}

function CategoryPage({ category }) {
  return (
    <>
      <h1 className="text-3xl font-bold">{category.title}</h1>
      <p className="my-4">{category.intro}</p>
      {category.topics.map((topic) => (
        <section
          key={topic.title}
          id={makeId(topic.title)}
          className="criteria mb-5 rounded border bg-white p-5"
        >
          <h2 className="text-xl font-bold text-teal-900">{topic.title}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            {topic.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

export default function App({ path }) {
  const parts = path.split("/").filter(Boolean);
  const category = categories.find((item) => item.slug === parts[1]);
  let page = <h1 className="text-3xl font-bold">Page not found</h1>;

  if (parts.length === 0) {
    page = <HomePage />;
  } else if (parts[0] === "lending-criteria" && parts.length === 1) {
    page = <CriteriaListPage />;
  } else if (parts[0] === "lending-criteria" && category) {
    page = <CategoryPage category={category} />;
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      <p className="bg-amber-200 p-2 text-center text-sm">
        Fictional lender, for testing only. This is not a real company.
      </p>
      <header className="bg-teal-900 p-5 text-white">
        <nav className="mx-auto flex max-w-5xl gap-6">
          <a href="/" className="font-bold">Oakbridge Mortgages</a>
          <a href="/lending-criteria/">Lending criteria</a>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl p-6">{page}</main>
    </div>
  );
}