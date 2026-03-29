import { useState } from 'react'
import './App.css'
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
 const [filter ,setFilter ] = useState("all")

 
  function toggleTask(index) {
    setTasks((prev) => prev.map((task, i) => {
      if (i === index) {
        if (task.status === "active") {
          return { ...task, status: "completed" };
        } else {
          return { ...task, status: "active" };
        }
      }
      return task;
    }));
  }

  function deleteTask(index) {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  }

  let filterTask = filter === "all" ? tasks : tasks.filter((task) => task.status === filter);
  return (
    <>
    <Header tasksCount={tasks.length}/>
    <TaskInput setTasks={setTasks} />
<FilterBar filter={filter} setFilter={setFilter}/>
<TaskList tasks={filterTask} toggleTask={toggleTask} deleteTask={deleteTask} />
    </>
  )
}

export default App
