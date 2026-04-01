import Form from "./components/Form";
import List from "./components/List";

function App() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Student Directory
      </h1>

      <div className="bg-white p-4 rounded shadow mb-6">
        <Form />
      </div>

      <div className="bg-white p-4 rounded shadow">
        <List />
      </div>
    </div>
  );
}

export default App;