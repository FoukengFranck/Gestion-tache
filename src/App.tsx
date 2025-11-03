import { useEffect, useState } from "react";
// Assurez-vous d'avoir ces fichiers :
import Todoitem from "./Todoitem";
import Footer from "./Footer.tsx";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

// --- Composant principal ---
function App() {
  const [input, setInput] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("Moyenne");

  // Utilisation de Set pour la gestion des sélections
  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set());

  // Initialisation des tâches depuis le localStorage
  const savedTodos = localStorage.getItem("todos");
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : [];
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  const [filter, setFilter] = useState<Priority | "Tous">("Tous");

  // Sauvegarde dans le localStorage à chaque changement de 'todos'
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Fonction pour ajouter une tâche
  function addTodo() {
    if (input.trim() === "") {
      return;
    }
    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority,
    };

    const newTodos = [newTodo, ...todos];
    setTodos(newTodos);
    setInput("");
    setPriority("Moyenne");
  }

  // Fonction pour supprimer une tâche
  function deleteTodo(id: number) {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  }

  // Fonction pour basculer la sélection d'une tâche
  function toggleSelectTodo(id: number) {
    const newSelected = new Set(selectedTodos);

    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedTodos(newSelected);
  }

  // --- Logique de filtrage des tâches ---
  const filteredTodos = todos.filter((todo) =>
    filter === "Tous" ? true : todo.priority === filter
  );

  // Compteurs pour les boutons de filtre
  const urgentCount = todos.filter((t) => t.priority === "Urgente").length;
  const mediumCount = todos.filter((t) => t.priority === "Moyenne").length;
  const lowCount = todos.filter((t) => t.priority === "Basse").length;
  const totalCount = todos.length;

  // --- Rendu du composant ---
  return (
    // J'ai mis le footer à l'extérieur du div de la todo list pour qu'il s'étende sur toute la largeur
    <div className="flex flex-col items-center min-h-screen p-5 bg-base-100">
      <div className="w-full max-w-2xl flex flex-col gap-4 my-8 bg-base-300 p-6 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-extrabold text-center text-primary mb-4">
          Ma Liste de Tâches
        </h2>

        {/* Section d'ajout de tâche */}
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            className="input input-bordered w-full"
            placeholder="Ajouter une tâche..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
          />

          <select
            className="select select-bordered w-full sm:w-1/2"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>

          <button onClick={addTodo} className=" btn btn-primary flex-shrink-0">
            Ajouter
          </button>
        </div>

        {/* Section de filtrage et d'affichage des tâches */}
        <div className="space-y-4">
          {/* Boutons de filtre */}
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              className={`btn btn-sm ${
                filter === "Tous" ? "btn-primary" : "btn-ghost"
              }`}
              onClick={() => setFilter("Tous")}
            >
              Tous ({totalCount})
            </button>

            <button
              className={`btn btn-sm ${
                filter === "Urgente" ? "btn-error" : "btn-ghost"
              }`}
              onClick={() => setFilter("Urgente")}
            >
              Urgente ({urgentCount})
            </button>

            <button
              className={`btn btn-sm ${
                filter === "Moyenne" ? "btn-warning" : "btn-ghost"
              }`}
              onClick={() => setFilter("Moyenne")}
            >
              Moyenne ({mediumCount})
            </button>

            <button
              className={`btn btn-sm ${
                filter === "Basse" ? "btn-success" : "btn-ghost"
              }`}
              onClick={() => setFilter("Basse")}
            >
              Basse ({lowCount})
            </button>
          </div>

          {/* Liste des tâches filtrées */}
          {filteredTodos.length > 0 ? (
            <ul className="divide-y divide-base-100/50 card bg-base-100 shadow-md">
              {filteredTodos.map((todo) => (
                // L'élément li n'est plus nécessaire ici si TodoItem gère son propre style
                <Todoitem
                  key={todo.id}
                  todo={todo}
                  isSelected={selectedTodos.has(todo.id)}
                  onDelete={() => deleteTodo(todo.id)}
                  onToggleSelect={toggleSelectTodo} // Pas besoin de () =>, la fonction est passée directement
                />
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-400 p-6 bg-base-100 rounded-lg">
              Aucune tâche à afficher pour ce filtre. 🎉
            </p>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
