// import { useState } from 'react'
// import './App.css'

// function App() {
//   const [list, setList] = useState([]);
//   const [title, setTitle] = useState('');
//   const [completed, setCompleted] = useState([]);

//   const addItem = () => {
//     setList([...list, title]);
//     setCompleted([...completed, false]);
//   };
//   return (
//     <div>
//       <h2>Todo List</h2>

//       <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
//       <button onClick={addItem}>Add</button>

//       <ul>

//         {list.map((item, index) => (
//           <li key={index}   style = {{ textDecoration:completed[index]? "line-through":'none'}}>
//             <input
  
//               type="checkbox"
//               onChange={() => {
//                 const newCompleted = [...completed];
//                 newCompleted[index] = !newCompleted[index];
//                 setCompleted(newCompleted);
//               }}

//             />
//             {item}
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default App
import { useState } from "react";

let App = () => {
  let [data, setData] = useState([
    { id: 1, title: "Wash clothes", completed: true },
    { id: 2, title: "Prepare for End Semester", completed: false },
    { id: 3, title: "Build a todo app", completed: true },
  ]);

  let [search, setSearch] = useState("");

  let [filter, setFilter] = useState(0);

  let [edit, setEdit] = useState(null);

  let handleAddTodo = (event) => {
    event.preventDefault();
    let title = event.target.elements.title.value;
    let newTodo = {
      id: Date.now(),
      title: title,
      completed: false,
    };
    let clonedTodos = [...data];
    clonedTodos.push(newTodo);
    event.target.elements.title.value = "";
    setData(clonedTodos);
  };

  let handleUpdateTodo = (event) => {
    event.preventDefault();
    let updatedTodos = data.map((item) => {
      if (item.id === edit.id) {
        return {
          ...item,
          title: event.target.elements.title.value,
          completed: item.completed,
        };
      } else {
        return item;
      }
    });
    event.target.elements.title.value = "";
    setEdit(null);
    setData(updatedTodos);
  };

  let handleDelete = (id) => () => {
    let filteredData = data.filter((item) => item.id !== id);
    setData(filteredData);
  };

  let handleCheckbox = (id) => () => {
    let mappedData = data.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          completed: !item.completed,
        };
      } else {
        return item;
      }
    });
    setData(mappedData);
  };

  let handleSearch = (event) => {
    setSearch(event.target.value);
  };

  return (
    <div>
      <h1>Todo App</h1>

      {edit ? (
        <form onSubmit={handleUpdateTodo}>
          <input
            required
            name="title"
            placeholder="Add todo"
            defaultValue={edit.title}
          />
          <button>Update</button>
        </form>
      ) : (
        <form onSubmit={handleAddTodo}>
          <input required name="title" placeholder="Add todo" />
          <button>Add</button>
        </form>
      )}

      <input
        placeholder="Search todos"
        value={search}
        onChange={handleSearch}
      />

      <div>
        <button
          style={{ backgroundColor: filter === 0 ? "lightblue" : "initial" }}
          onClick={() => setFilter(0)}
        >
          📋All
        </button>
        <button
          style={{ backgroundColor: filter === 1 ? "lightblue" : "initial" }}
          onClick={() => setFilter(1)}
        >
          ⌛️Pending
        </button>
        <button
          style={{ backgroundColor: filter === 2 ? "lightblue" : "initial" }}
          onClick={() => setFilter(2)}
        >
          ✅Completed
        </button>
      </div>

      <ul>
        {data
          .filter((item) =>
            item.title.toLowerCase().includes(search.toLowerCase()),
          )
          .filter((item) => {
            switch (filter) {
              case 0:
                return true;
              case 1:
                return item.completed === false;
              case 2:
                return item.completed === true;
            }
          })
          .map((item) => (
            <li key={item.id}>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={handleCheckbox(item.id)}
              />
              <span
                style={{
                  textDecoration: item.completed ? "line-through" : "initial",
                }}
              >
                {item.title}
              </span>
              <button onClick={handleDelete(item.id)}>🗑️ Delete</button>
              <button onClick={() => setEdit(item)}>✏️ Edit</button>
            </li>
          ))}
      </ul>
    </div>
  );
};
export default App;