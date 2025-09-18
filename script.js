// ===== Displays =====
const displays = {
   first: document.getElementById("firstDisplay"),
   addTask: document.getElementById("addTaskDisplay"),
   allTasks: document.getElementById("allTasksDisplay"),
   chart: document.getElementById("chartDisplay"),
   profile: document.getElementById("profileDisplay"),
   completedList: document.getElementById("completedList"),
   notificationContainer: document.getElementById("notificationContainer"),
 };
 
 // ===== Bottom Navigation Buttons =====
 const navBtns = {
   home: document.getElementById("homeBtn"),
   task: document.getElementById("taskBtn"),
   addTask: document.getElementById("addTaskBtn"),
   chart: document.getElementById("chartBtn"),
   profile: document.getElementById("profileBtn"),
   notification: document.getElementById("notificationBtn"),
 };
 
 // ===== Task Controls =====
 const taskControls = {
   seeAll: document.getElementById("seeAllBtn"),
   saveTask: document.getElementById("saveTaskBtn"),
   leftArrow: document.querySelectorAll("#leftArrow"),
   backBtn: document.querySelectorAll("#backBtn"),
   allBtn: document.getElementById("allBtn"),
   completedBtn: document.getElementById("completedBtn"),
 };
 
 // ===== Progress Info =====
 const progress = {
   percent: document.getElementById("progressPercent"),
   text: document.getElementById("progressText"),
   todayNumber: document.querySelectorAll(".todayTaskNumber"),
   todayTasks: document.getElementById("todayTasks"),
   greetingHeader: document.getElementById("greetingHeader"),
 };
 
 // ===== Inputs =====
 const inputs = {
   date: document.getElementById("dateInput"),
   time: document.getElementById("startTime"),
   category: document.getElementById("category"),
   title: document.getElementById("taskNameInput")
 };
 const ul = document.getElementById('ul');
 const ul2 = document.getElementById('ul2');
 
 // ===== Task Lists =====
 const taskLists = {
   allTasks: document.querySelectorAll("#allTasks"),
   checkboxes: document.querySelectorAll("#checkbox"),
   deleteBtns: document.querySelectorAll(".deleteBtn")
 };

 function changeDisplay(){
  navBtns.addTask.addEventListener('click', ()=>{
    displays.allTasks.style.display = 'none';
    displays.first.style.display = 'none';
    displays.chart.style.display = 'none';
    displays.profile.style.display = 'none';
    displays.addTask.style.display = 'flex';
  });
  navBtns.task.addEventListener('click', ()=>{
    displays.allTasks.style.display = 'flex';
    displays.first.style.display = 'none';
    displays.chart.style.display = 'none';
    displays.profile.style.display = 'none';
    displays.addTask.style.display = 'none';
    createTask2();
  });
  navBtns.home.addEventListener('click', ()=>{
    displays.allTasks.style.display = 'none';
    displays.first.style.display = 'flex';
    displays.chart.style.display = 'none';
    displays.profile.style.display = 'none';
    displays.addTask.style.display = 'none';
    createTask();
  });
  navBtns.chart.addEventListener('click', ()=>{
    displays.allTasks.style.display = 'none';
    displays.first.style.display = 'none';
    displays.chart.style.display = 'flex';
    displays.profile.style.display = 'none';
    displays.addTask.style.display = 'none';
  });
  navBtns.profile.addEventListener('click', ()=>{
    displays.allTasks.style.display = 'none';
    displays.first.style.display = 'none';
    displays.chart.style.display = 'none';
    displays.profile.style.display = 'flex';
    displays.addTask.style.display = 'none';
  });
  for (let btn of taskControls.backBtn){
    btn.addEventListener('click', ()=>{
      displays.allTasks.style.display = 'none';
        displays.first.style.display = 'flex';
        displays.chart.style.display = 'none';
        displays.profile.style.display = 'none';
        displays.addTask.style.display = 'none';
        createTask();
    })
  }
  taskControls.seeAll.addEventListener('click', ()=>{
    displays.allTasks.style.display = 'flex';
    displays.first.style.display = 'none';
    displays.chart.style.display = 'none';
    displays.profile.style.display = 'none';
    displays.addTask.style.display = 'none';
    createTask2();
  });
  for (let btn of taskControls.leftArrow){
    btn.addEventListener('click', ()=>{
      displays.allTasks.style.display = 'none';
        displays.first.style.display = 'flex';
        displays.chart.style.display = 'none';
        displays.profile.style.display = 'none';
        displays.addTask.style.display = 'none';
        createTask();
    })
  }
  // taskControls.allBtn.addEventListener('click', ()=>{
  //   ul.style.display = 'flex';
  //   displays.completedList.style.display = 'none';
  // });
  // taskControls.completedBtn.addEventListener('click', ()=>{
  //   ul.style.display = 'none';
  //   displays.completedList.style.display = 'flex';
  // })
}
 changeDisplay();
 
 let habits = JSON.parse(localStorage.getItem('habits'))||[];

 taskControls.saveTask.addEventListener('click', ()=>{
    saveTask()
 });

 function createTask() {
  ul.innerHTML = ''; 
  ul2.innerHTML = '';

  habits.forEach((habit, index) => {
    let div = document.createElement('div');
    div.className = 'list1';
    div.innerHTML = `
      <li class="lists">  
              <div class ='status'>${habit.completed ? "": ""}</div>                           
              <div class ='rows'>
                <i class="${habit.completed ? 'fa-solid fa-check-to-slot': 'fa-regular fa-square checkbox'}" id='checkbox'></i>
              <span class="taskName">${habit.name}.</span>
              <span class="tworights"><i class="${habit.completed ? 'fa-solid fa-check-double twoRights': ''}"></i></span>
              <button class="deleteBtn">
                  <i class="fa-regular fa-circle-xmark"></i>
              </button>
              </div>                                         
          </li>
          <div class="bottom">             
              <span class="date">Scheduled on : ${habit.date}</span>
              <span class="time">At: ${habit.time}</span>
          </div>
    `;

    if(ul.innerHTML = ''){
      let p = document.createElement('p');
      p.className = noTaskText;
      p.innerText = 'For now you have no task.';

    }
    // Add the event listener to a single, existing parent container (e.g., the <ul>)
div.addEventListener('click', (e) => {
  // Check if the clicked element or its closest parent is the delete button
  const deleteBtn = e.target.closest('.deleteBtn');
  const checkbox = e.target.closest('.checkbox');
  
  

  if (deleteBtn) {
      console.log('The delete button was clicked!');
      habits.splice(index, 1);
      createTask();
      localStorage.setItem('habits', JSON.stringify(habits));
  }
  else{
      habit.completed = !habit.completed;
      localStorage.setItem('habits', JSON.stringify(habits));
      console.log('The checkbox was clicked!');
      createTask();
      displayStatus();
      todayTask();
  }
   

});
    // div.addEventListener("click", (e) => {
    //   e.stopPropagation();
    //     habit.completed = true; 
    //     localStorage.setItem("habits", JSON.stringify(habits));
    //     createTask(); 
    //     displayStatus();
    // });

   
    // div.querySelector('.deleteBtn').addEventListener('click', (e) => {
    //   habits.forEach((habit, index) => {
    //     habit.splice(index, 1);
    //   })
    //   saveTask();
    //   displayStatus();
    // });

    
    // if (habit.completed) {
    //   displays.completedList.appendChild(div);
    // } else {
    //   ul.appendChild(div);
    // }
    ul.appendChild(div);
  });
  localStorage.setItem('habits', JSON.stringify(habits));
}

function createTask2() {
  ul.innerHTML = ''; 
  ul2.innerHTML = '';

  habits.forEach((habit, index) => {
    let div2 = document.createElement('div');
    div2.className = 'list1';
    div2.innerHTML = `
      <li class="lists">  
              <div class ='status'>${habit.completed ? "": ""}</div>                           
              <div class ='rows'>
                <i class="${habit.completed ? 'fa-solid fa-check-to-slot': 'fa-regular fa-square checkbox'}" id='checkbox'></i>
              <span class="taskName">${habit.name}.</span>
              <span class="tworights"><i class="${habit.completed ? 'fa-solid fa-check-double twoRights': ''}"></i></span>
              <button class="deleteBtn">
                  <i class="fa-regular fa-circle-xmark"></i>
              </button>
              </div>                                         
          </li>
          <div class="bottom">             
              <span class="date">${habit.date}</span>
              <span class="time">${habit.time}</span>
          </div>
    `;

    // Add the event listener to a single, existing parent container (e.g., the <ul>)
div2.addEventListener('click', (e) => {
  // Check if the clicked element or its closest parent is the delete button
  const deleteBtn = e.target.closest('.deleteBtn');
  const checkbox = e.target.closest('.checkbox');
  
  

  if (deleteBtn) {
      console.log('The delete button was clicked!');
      habits.splice(index, 1);
      createTask2();
      localStorage.setItem('habits', JSON.stringify(habits));
  }
  else{
      habit.completed = !habit.completed;
      localStorage.setItem('habits', JSON.stringify(habits));
      console.log('The checkbox was clicked!');
      createTask2();
      displayStatus();
      todayTask();
  }
   

});
    // div.addEventListener("click", (e) => {
    //   e.stopPropagation();
    //     habit.completed = true; 
    //     localStorage.setItem("habits", JSON.stringify(habits));
    //     createTask(); 
    //     displayStatus();
    // });

   
    // div.querySelector('.deleteBtn').addEventListener('click', (e) => {
    //   habits.forEach((habit, index) => {
    //     habit.splice(index, 1);
    //   })
    //   saveTask();
    //   displayStatus();
    // });

    
    // if (habit.completed) {
    //   displays.completedList.appendChild(div);
    // } else {
    //   ul.appendChild(div);
    // }
    ul2.appendChild(div2);
  });
  localStorage.setItem('habits', JSON.stringify(habits));
}

function greeting(){
  const now = new Date();
  const hour = now.getHours();
  if(hour >= 1 && hour <= 11){
    progress.greetingHeader.innerText = 'Morning👋';
  }else if(hour >= 12  && hour <= 18){
    progress.greetingHeader.innerText = 'Afternoon👋';
  }else{
    progress.greetingHeader.innerText = 'Evening👋';
  }
}



 function saveTask(){
  let name = inputs.title.value.trim();
  let date = inputs.date.value.trim();
  let time = inputs.time.value.trim();
  if(name === ''|| date === ''|| time === ''){
    inputs.title.style.border = '1px solid red';
    inputs.date.style.border = '1px solid red';
    inputs.time.style.border = '1px solid red';
    setTimeout(()=>{
      inputs.title.style.border = 'none';
      inputs.date.style.border = 'none';
      inputs.time.style.border = 'none';
    }, 1000)
  }
  if(name && date && time){
    const exists = habits.some(h => h.name === name && h.date === date && h.time === time);
        if(!exists) {
            habits.push({
                name: name,
                date: date,
                time: time,
                completed: false
            });
    localStorage.setItem('habits', JSON.stringify(habits));
        displays.allTasks.style.display = 'none';
        displays.first.style.display = 'flex';
        displays.chart.style.display = 'none';
        displays.profile.style.display = 'none';
        displays.addTask.style.display = 'none';
  }
  
  createTask();
  createTask2();
  displayStatus();
  inputs.title.value = '';
  inputs.date.value = '';
  inputs.time.value = '';
 }
 }
 function displayStatus(){
    let currentDoneTasks = habits.filter(habit => habit.completed).length;
    if(currentDoneTasks === 0){
      progress.percent.innerHTML = "0%";
      progress.text.innerHTML = "No tasks for today.";
      return;
    }
    let totalTasks = habits.length;
    let progressPercent = (currentDoneTasks/totalTasks * 100).toFixed(0)
    progress.percent.innerHTML = `${progressPercent}%`;

  switch (true) {
    case (progressPercent >= 0 && progressPercent < 15):
      progress.text.innerHTML = "You are just starting today!";
      break;
    case (progressPercent >= 15 && progressPercent < 30):
      progress.text.innerHTML = "Making some progress!";
      break;
    case (progressPercent >= 30 && progressPercent < 45):
      progress.text.innerHTML = "Getting there!";
      break;
    case (progressPercent >= 45 && progressPercent < 60):
      progress.text.innerHTML = "Almost halfway done!";
      break;
    case (progressPercent >= 60 && progressPercent < 75):
      progress.text.innerHTML = "More than halfway!";
      break;
    case (progressPercent >= 75 && progressPercent < 90):
      progress.text.innerHTML = "Almost done!";
      break;
    case (progressPercent >= 90 && progressPercent <= 100):
      progress.text.innerHTML = "Great job! You finished most of your tasks!";
      break;
    default:
      progress.text.innerHTML = "No tasks for today.";
  }
  
 }
function todayTask(){
  localStorage.getItem('habits');
  let nonCompletedTask = habits.filter((habit => !habit.completed));
  console.log(nonCompletedTask);
  progress.todayNumber.forEach(num => {
    num.innerText = nonCompletedTask.length;
  })
  
}

navBtns.notification.addEventListener('click', ()=>{
  notificationContainer.style.display = notificationContainer.style.display === 'none' || notificationContainer.style.display === "" ? 'flex': 'none';
});
document.getElementById('xBtn').addEventListener('click', ()=>{
  notificationContainer.style.display = 'none';
})
 document.addEventListener('DOMContentLoaded', ()=>{
  createTask();
  displayStatus();
  greeting();
  todayTask();
 })

