import { useState } from "react";

export default function AddStartup() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    industry: "",
    fundingStage: "",
    website: "",
    contactEmail: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/startups", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      alert("Startup added successfully!");
      setFormData({ name: "", description: "", industry: "", fundingStage: "", website: "", contactEmail: "" });
    } else {
      alert("Failed to add startup");
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Add Your Startup</h1>

      <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-lg">
        <input className="w-full p-2 border rounded mb-4" type="text" name="name" placeholder="Startup Name" onChange={handleChange} value={formData.name} required />
        <textarea className="w-full p-2 border rounded mb-4" name="description" placeholder="Description" onChange={handleChange} value={formData.description} required />
        <input className="w-full p-2 border rounded mb-4" type="text" name="industry" placeholder="Industry" onChange={handleChange} value={formData.industry} required />
        <input className="w-full p-2 border rounded mb-4" type="text" name="fundingStage" placeholder="Funding Stage" onChange={handleChange} value={formData.fundingStage} required />
        <input className="w-full p-2 border rounded mb-4" type="text" name="website" placeholder="Website" onChange={handleChange} value={formData.website} />
        <input className="w-full p-2 border rounded mb-4" type="email" name="contactEmail" placeholder="Contact Email" onChange={handleChange} value={formData.contactEmail} required />
        <button type="submit" className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700">Submit</button>
      </form>
    </div>
  );
}
