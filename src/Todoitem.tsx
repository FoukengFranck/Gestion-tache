import { Trash } from "lucide-react";
type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

type Props = {
  todo: Todo;
  onDelete: () => void;
  isSelected: boolean;
  onToggleSelect: (id : number) => void;
};

const Todoitem = ({ todo, onDelete, isSelected, onToggleSelect }: Props) => {
  return (
    <div>
      <li className="p-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              className="checkbox checkbox-primary checkbox-sm"
              checked={isSelected}
              onChange={() => onToggleSelect(todo.id)}
            />

            <span className="text-md font-bold">
              <span>{todo.text}</span>

              <span
                className={`badge badge-sm badge-soft ${
                  todo.priority === "Urgente"
                    ? "badge-error"
                    : todo.priority === "Moyenne"
                    ? "badge-warning"
                    : "badge-success"
                } ml-2`}
              >
                {todo.priority}
              </span>
            </span>
          </div>
          <button onClick={onDelete} className="btn btn-sm btn-error btn-soft">
            <Trash className="w-4 h-4 text-red-500 hover:text-red-700 cursor-pointer" />
          </button>
        </div>
      </li>
    </div>
  );
};

export default Todoitem;

{
  /* <strong>{todo.priority}</strong> */
}
