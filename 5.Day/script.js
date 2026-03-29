

// state and variable
let board = {
    todo: [],
    inProgress: [],
    done: []
}
let resetBtn = document.querySelector(".resetBtn");
let addBtn = document.querySelector(".addBtn");
const columns = document.querySelectorAll(".items");

// reading all the task form the localStorage


function readTasks() {
    const data = localStorage.getItem("board")
     if(data) {
        board = JSON.parse(data)
    }
    
     renderBoard()
    
}
readTasks()


// rendering board task
function renderBoard(){
    columns.forEach((column,index)=>{
        column.innerHTML = ''; // Clear first
        const columnTypes = ['todo', 'inProgress', 'done'];
        const columnType = columnTypes[index];
        
        board[columnType].forEach((item)=>{
            column.innerHTML += `<div id="${item.id}" class="draggableItem" draggable="true">${item.text}</div>`
        })
    })
}




function addTask(){
 let taskText = prompt("enter Task");
 if (!taskText || !taskText.trim()) {
     return;
 }

 let task = { id: Date.now(), text: taskText.trim() };
 board.todo.push(task);

 localStorage.setItem("board",JSON.stringify(board));
 renderBoard();
 

}



// Track which column item came from
let sourceColumn = null;

document.addEventListener("dragstart",(e)=>{
    e.target.classList.add("dragging");
    sourceColumn = e.target.closest(".items");
})

document.addEventListener("dragend",(e)=>{
    e.target.classList.remove("dragging");
    sourceColumn = null;
})

columns.forEach((column)=>{
    
    column.addEventListener("dragover",(e)=>{
        e.preventDefault();
        let currentItem = document.querySelector(".dragging");
       
    })
    
    column.addEventListener("drop",(e)=>{
        e.preventDefault();
        let currentItem = document.querySelector(".dragging");
        let destColumnType = column.classList[1]; // todo, inProgress, done
        let itemId = currentItem.id;
        let itemText = currentItem.innerText;
        
        // Remove from old array
        if(sourceColumn) {
            let sourceType = sourceColumn.classList[1];
        board[sourceType] = board[sourceType].filter(item => item.id != Number(itemId));
// or use !== with Number conversion
        }
        
        // Add to new array
        board[destColumnType].push({id: itemId, text: itemText});
        
        localStorage.setItem("board", JSON.stringify(board));
        renderBoard();
        console.log(board);
    })
})


function reset() {
   let res =  prompt("do you really want to remove all the task (y , n ) ?")
    if(res == "y"|| res ==  "yes"){
        localStorage.removeItem("board")
        console.log("board clear");
    }
    renderBoard()
    
}
resetBtn.addEventListener("click",(e)=>{
    reset()
})
addBtn.addEventListener("click",(e)=>{
 addTask()
})