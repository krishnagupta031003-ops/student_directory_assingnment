import { useEffect, useState } from "react";
import axios from "axios";

function List() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/members");
      setMembers(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = members.filter((m) =>
    m.fullName.toLowerCase().includes(search.toLowerCase()) ||
    m.college.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search by name or college..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-4"
      />

      {/* ⏳ Loading */}
      {loading && <p className="text-gray-500">Loading...</p>}

      {/* 📭 No data */}
      {!loading && filtered.length === 0 && (
        <p className="text-gray-500">No members found</p>
      )}

      {/* 📋 List */}
      <div className="space-y-4">
        {filtered.map((m) => (
          <div
            key={m._id}
            className="bg-white p-4 rounded shadow border"
          >
            <h3 className="text-lg font-semibold text-blue-600">
              {m.fullName}
            </h3>
            <p className="text-gray-700">{m.email}</p>
            <p className="text-gray-500">{m.college}</p>
            <p className="text-gray-400 text-sm">
              {m.department} • Year {m.year}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default List;