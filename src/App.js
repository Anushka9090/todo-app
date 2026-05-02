// import React, { useState, useEffect } from "react";
// import "./App.css";

// function App() {
//   const [task, setTask] = useState("");
//   const [list, setList] = useState([]);
//   const[editIndex, setEditIndex] = useState(null);
//   const[filter, setFilter]=useState("all");

//   const handleChange = (event) => {
//     setTask(event.target.value);
//   };

//   const addTask = () => {
//     if (task.trim() === "") return;

//     if(editIndex!=null){
//       const newList=[...list];
//       newList[editIndex].text=task;
//       setList(newList);
//       setEditIndex(null);
//     }
//     else{
//       setList([...list, {text: task, completed: false}]);
//     }

//     setTask("");
//   };


//   const deleteTask = (index) => {
//     const newList = list.filter((_, i) => i !== index);
//     setList(newList);
//   };

//   const toggleComplete=(index)=>{
//     const newList=[...list];
//     newList[index].completed= !newList[index].completed;
//     setList(newList);
//   };

//   const startEdit=(index)=>{
//     setTask(list[index].text);
//     setEditIndex(index);
//   };

//   const clearAll=() =>{
//     setList([]);
//   };

//   const filteredList = list.filter((item) => {
//     if (filter === "completed") return item.completed;
//     if (filter === "pending") return !item.completed;
//     return true;
//   });


//   useEffect(() => {
//     const savedTasks = JSON.parse(localStorage.getItem("tasks"));
//     if (savedTasks) {
//       setList(savedTasks);
//     }
//   }, []);

  
//   useEffect(() => {
//     localStorage.setItem("tasks", JSON.stringify(list));
//   }, [list]);

//   return (
//     <div className="container">
//       <h1>To-Do List</h1>

//       <input
//         type="text"
//         value={task}
//         placeholder="Enter task..."
//         onChange={handleChange}
//         className="input"
//       />

//       <button onClick={addTask}>{editIndex !==null ? "Update" : "Add"}</button>
//        <button onClick={clearAll} style={{marginLeft:"10px"}}>Clear All</button>
       
//         <div style={{ marginTop: "10px" }}>
//         <button onClick={() => setFilter("all")}>All</button>
//         <button onClick={() => setFilter("completed")} style={{ marginLeft: "5px" }}>
//           Completed
//         </button>
//         <button onClick={() => setFilter("pending")} style={{ marginLeft: "5px" }}>
//           Pending
//         </button>
//       </div>


//       <ul style={{listStyle:"none", padding:0}}>
//         {filteredList.map((item, index) => (
//           <li key={index}
//           style={{
//             marginTop:"10px",
//             textDecoration:item.completed ? "line-through":"none",
//           }}>
//             <input type="checkbox" checked={item.completed}onChange={()=> toggleComplete(index)}/>
//             {item.text}
//             <button onClick={()=> startEdit(index)}> ✏️ </button>
//             <button onClick={() => deleteTask(index)}> ❌</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;



import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("all");

  const handleChange = (event) => {
    setTask(event.target.value);
  };

  const addTask = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const newList = [...list];
      newList[editIndex].text = task;
      setList(newList);
      setEditIndex(null);
    } else {
      setList([...list, { text: task, completed: false }]);
    }

    setTask("");
  };

  const deleteTask = (index) => {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
  };

  const toggleComplete = (index) => {
    const newList = [...list];
    newList[index].completed = !newList[index].completed;
    setList(newList);
  };

  const startEdit = (index) => {
    setTask(list[index].text);
    setEditIndex(index);
  };

  const clearAll = () => {
    setList([]);
  };

  const filteredList = list.filter((item) => {
    if (filter === "completed") return item.completed;
    if (filter === "pending") return !item.completed;
    return true;
  });

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setList(savedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(list));
  }, [list]);

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <input
        type="text"
        value={task}
        placeholder="Enter task..."
        onChange={handleChange}
        className="input"
      />

      <button className="btn" onClick={addTask}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <button className="btn" onClick={clearAll}>
        Clear All
      </button>

      <div>
        <button className="btn" onClick={() => setFilter("all")}>
          All
        </button>
        <button className="btn" onClick={() => setFilter("completed")}>
          Completed
        </button>
        <button className="btn" onClick={() => setFilter("pending")}>
          Pending
        </button>
      </div>

      <ul>
        {filteredList.map((item, index) => (
          <li
            key={index}
            className={item.completed ? "task completed" : "task"}
          >
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleComplete(index)}
            />

            {item.text}

            <div>
              <button className="btn" onClick={() => startEdit(index)}>
                ✏️
              </button>
              <button className="btn" onClick={() => deleteTask(index)}>
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;