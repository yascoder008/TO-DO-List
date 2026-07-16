let Input = document.getElementById("myInput")
let addBtn = document.getElementById("add-btn")
let tasksCont = document.getElementById("tasksCont");
let pendings = document.getElementById('pending')
let count = 0;

addBtn.addEventListener('click', ()=>{

    let inputValue = Input.value
    
    if(inputValue !== ""){

        count+=1
        
        let task = document.createElement('div')
        task.classList.add('task')
        
        let taskTxt = document.createElement('div')
        taskTxt.classList.add('textTask')
        
        let checkBtn = document.createElement('input')
        checkBtn.type = 'checkbox'
        checkBtn.classList.add('check')
        
        let bin = document.createElement('img')
        bin.src = 'bin.png'
        bin.alt = 'bin Icon'
        bin.classList.add('binIcon')

        pendings.innerHTML = `You have ${count} pending tasks`

        task.appendChild(taskTxt)
        task.appendChild(checkBtn)
        task.appendChild(bin)
        tasksCont.appendChild(task)

        taskTxt.textContent = inputValue
        Input.value = ""
    }
})

tasksCont.addEventListener('click', (e) => {
    if (e.target.classList.contains('binIcon')) {
        e.target.closest('.task').remove()
        count -= 1
        pendings.innerHTML = count > 0 ? `You have ${count} pending tasks` : `No pending tasks`
    }
    else if(e.target.classList.contains('check')){
        let taskBar = e.target.closest('.task').querySelector('.textTask')
        taskBar.classList.toggle('done') 
    }
})

let bottom = document.getElementById("bottom")
bottom.addEventListener('click', ()=>{
    tasksCont.replaceChildren()
    count = 0
    pendings.innerHTML = 'No prending tasks'
})