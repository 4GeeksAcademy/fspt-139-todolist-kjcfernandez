import React, { useState, useEffect } from "react";

const Home = () => {
  const [tareas, setTareas] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const crearUsuario = async () => {
    const response = await fetch("https://playground.4geeks.com/todo/users/pepe", {
      method: "POST",
    });
    await response.json();
  };

  const crearTarea = async () => {
    const response = await fetch("https://playground.4geeks.com/todo/todos/pepe", {
      method: "POST",
      body: JSON.stringify({
        label: inputValue,
        is_done: false,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    await response.json();
    if (response.ok) {
      buscarTareas();
    }
  };

  const buscarTareas = async () => {
    const response = await fetch("https://playground.4geeks.com/todo/users/pepe", {
      method: "GET",
    });
    if (!response.ok) {
      crearUsuario();
      return;
    }

    const data = await response.json();
    setTareas(data.todos);
  };

  const eliminarTarea = async (id) => {
    const response = await fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      buscarTareas();
    }
  };

  useEffect(() => {
    buscarTareas();
  }, []);

  return (
    <div className="page">
      <h1 className="title">todos</h1>

      <div className="card">
        <input
          className="input"
          type="text"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && inputValue.trim()) {
              crearTarea();
              setInputValue("");
            }
          }}
        />

        <ul className="list">
          {tareas.length > 0 ? (
            tareas.map((tarea) => (
              <li key={tarea.id} className="item">
                <span>{tarea.label}</span>
                <span
                  className="delete-icon"
                  onClick={() => eliminarTarea(tarea.id)}
                >
                  ×
                </span>
              </li>
            ))
          ) : (
            <li className="empty">No hay tareas aún</li>
          )}
        </ul>

        {tareas.length > 0 && (
          <div className="footer">
            {tareas.length} item{tareas.length !== 1 ? "s" : ""} left
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
