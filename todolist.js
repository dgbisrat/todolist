
const addButton  = document.querySelector('.add-button');
const listContainer = document.querySelector('#list-container') ;
const inputBox = document.querySelector('#input-box');

/* addButton.addEventListener("click", addTask) */; /* why the alert display twice  */

function addTask(){
    if(inputBox.value === ''){
        alert('You must write something!');
    } else{
        
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        /* listContainer.append(li); why it doesn't work */
        listContainer.appendChild(li);

        let span = document.createElement('span');
        span.innerHTML = '\u00d7';
        li.appendChild(span);
    }

    inputBox.value = '';
    saveData();
}





inputBox.addEventListener('keypress', function(e){
    if(e.key === 'Enter'){
        addTask();
    }
})/* why we donot add this in button instead of inputBox */



listContainer.addEventListener('click', function(e){
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked');
        saveData();

    } else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        saveData();
    }
}, false); /* what happen it is true */




function saveData(){
    localStorage.setItem('data', listContainer.innerHTML);/* why we store the content of the listContainer why not others */
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem('data');
}

showTask();




















