import { useState } from "react";

function DynamicInput({
  label,
  values,
  setValues,
  placeholder,
}) {
  const addField = () => {
    setValues([...values, ""]);
  };

  const removeField = (index) => {
    const updated = values.filter((_, i) => i !== index);
    setValues(updated);
  };

  const updateField = (index, value) => {
    const updated = [...values];
    updated[index] = value;
    setValues(updated);
  };

  return (
    <div className="space-y-2">
      <label className="font-semibold text-gray-700">{label}</label>

      {values.map((val, index) => (
        <div key={index} className="flex gap-2">
          <input
            type="text"
            value={val}
            placeholder={placeholder}
            onChange={(e) => updateField(index, e.target.value)}
            className="input flex-1"
          />

          <button
            type="button"
            onClick={() => removeField(index)}
            className="px-3 rounded-xl bg-red-500 text-white hover:bg-red-600"
          >
            ✕
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addField}
        className="text-sm text-black font-semibold hover:underline"
      >
        + Add {label}
      </button>
    </div>
  );
}

export default function AddMovie() {
  const [name, setName] = useState("");
  const [releasedate, setReleasedate] = useState("");
  const [length, setLength] = useState("");
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState("");
  const [released, setReleased] = useState(false);
  const [encodeName, setEncodeName] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  // Array fields
  const [languages, setLanguages] = useState([""]);
  const [categories, setCategories] = useState([""]);
  const [castNames, setCastNames] = useState([""]);
  const [theaters, setTheaters] = useState([""]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name,
      releasedate,
      length: Number(length),
      genre,
      langauage: languages.filter(Boolean),
      category: categories.filter(Boolean),
      castNames: castNames.filter(Boolean),
      theaters: theaters.filter(Boolean),
      released,
      description,
      encodeName,
      poster: { url: posterUrl },
      video: { url: videoUrl },
    };

    try {
      const res = await fetch("/movie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed");

      alert("🎬 Movie created successfully");
    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-3xl rounded-2xl shadow-xl p-8 space-y-6"
      >
        <h1 className="text-3xl font-bold text-center">Create Movie</h1>

        <input
          className="input"
          placeholder="Movie Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <input
            type="date"
            className="input"
            value={releasedate}
            onChange={(e) => setReleasedate(e.target.value)}
          />
          <input
            type="number"
            className="input"
            placeholder="Length (minutes)"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
        </div>

        <input
          className="input"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />

        {/* Dynamic Array Inputs */}
        <DynamicInput
          label="Languages"
          values={languages}
          setValues={setLanguages}
          placeholder="Language"
        />

        <DynamicInput
          label="Categories"
          values={categories}
          setValues={setCategories}
          placeholder="Category"
        />

        <DynamicInput
          label="Cast Names"
          values={castNames}
          setValues={setCastNames}
          placeholder="Actor Name"
        />

        <DynamicInput
          label="Theaters"
          values={theaters}
          setValues={setTheaters}
          placeholder="Theater Name"
        />

        <textarea
          className="input h-28 resize-none"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-4">
          <input
            className="input"
            placeholder="Poster URL"
            value={posterUrl}
            onChange={(e) => setPosterUrl(e.target.value)}
          />
          <input
            className="input"
            placeholder="Video URL"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
          />
        </div>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={released}
            onChange={(e) => setReleased(e.target.checked)}
          />
          Released
        </label>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800"
        >
          Create Movie
        </button>
      </form>
    </div>
  );
}

