import React from 'react'

function TaskList({ tasks, toggleTask, deleteTask }) {
  if (!tasks || tasks.length === 0) {
    return <h1>Task not found</h1>;
  }

  return (
    <>
     <table className='border-2 border-white w-full text-center'>
        <tr  className="border-2"><td  className="border-2">Title</td> <td  className="border-2">Priority</td> <td  className="border-2">Status</td> <td className='border-2'>Action </td> <td>delete</td></tr>
         {tasks.map((task, index) => (
        <tr className={`border-2 ${task.status === "active" ? "text-blue-500" : "line-through"}`} key={index}><td className='border-2' >{task.title}</td><td>{task.priority}</td> <td className={`border-2 ${task.status === "active" ? "text-green-500" : "text-blue-600"}`}> {task.status}</td> <td className='border-2'><input onChange={() => toggleTask(index)} checked={task.status === "completed"} type="checkbox" className='bg-green-500 accent-emerald-500' /></td> <td><button onClick={() => deleteTask(index)} className='del' >Del</button></td></tr>
      ))}
     </table>
    </>
  );
}

export default TaskList