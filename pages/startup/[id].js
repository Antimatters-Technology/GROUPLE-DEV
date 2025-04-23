import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function StartupDetails() {
  const router = useRouter();
  const { id } = router.query;
  const [startup, setStartup] = useState(null);

  useEffect(() => {
    if (id) {
      fetch(`/api/startups/${id}`)
        .then((res) => res.json())
        .then((data) => setStartup(data))
        .catch((err) => console.error("Error fetching startup:", err));
    }
  }, [id]);

  if (!startup) return <p>Loading...</p>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold">{startup.name}</h1>
      <p className="text-lg">{startup.description}</p>
      <p className="text-sm text-gray-500">Industry: {startup.industry}</p>
      <p className="text-sm text-gray-500">Funding Stage: {startup.fundingStage}</p>
      <a href={startup.website} className="text-blue-500 hover:underline">Visit Website</a>
    </div>
  );
}
