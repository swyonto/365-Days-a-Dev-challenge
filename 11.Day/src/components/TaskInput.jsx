import { useState } from 'react';

const TaskInput = ({ setTasks }) => {
    const [input , setInput] = useState("");
  const [priority, setPriority] = useState("low");

  function addTask() {
    if (input.trim()) {
      setTasks((prev) => [...prev, { title: input, priority,status:"active" }]);
      setInput("");
    }
  }

  return (
    <div>
      <div className="taskInput w-full h-50 bg-gray-800  gap-1.5  flex flex-col items-center">
        <label htmlFor="title">Title:</label>
        <input placeholder="Enter Title ...." className="bg-white border-2 border-blue-500 rounded-md p-1.5   text-black " type="text" id="title" value={input} onChange={(e) => setInput(e.target.value)} />
        <label htmlFor="priority">Priority</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} className="border-2 bg-blue-600  rounded-md " name="priority" id="priority">
          <option value="high">High</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
        </select>
        <button onClick={addTask} className="bg-green-500 h-10 rounded-md  w-20 ">Add Task</button>
      </div>
    </div>
  );
};

export default TaskInput;