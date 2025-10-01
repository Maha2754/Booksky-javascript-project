//selecting popup-box, overlay and button
var popupoverlay=document.querySelector('.popup-overlay')
var popup=document.querySelector('.popup-box')
var plusbutton=document.getElementById('add-popup-button')
plusbutton.addEventListener('click',function(){
    popupoverlay.style.display='block';
    popup.style.display='block';
})


//select cancel button
var cancelbutton=document.getElementById('cancel')
cancelbutton.addEventListener('click',function(event){     //inga nama event pass pannanum nu nesessary illa becase eventListener create pannumpothu default ta va event create agidum
    event.preventDefault();
})

cancelbutton.addEventListener('click',function(){
    popupoverlay.style.display='none';
    popup.style.display='none';
})

//select container,add-book button,book-title-input,book-author-input,book-description-input
var container=document.querySelector('.container')
var addbookbutton=document.getElementById('add-book')
var booktitleinput=document.getElementById('book-title-input')
var bookauthorinput=document.getElementById('book-author-input');
var bookdescriptioninput=document.getElementById('book-description-input')



addbookbutton.addEventListener('click',function(event){     //inga nama event pass pannanum nu nesessary illa becase eventListener create pannumpothu default ta va event create agidum
    event.preventDefault();
})


addbookbutton.addEventListener('click',function(){
    var div=document.createElement('div')
    div.setAttribute('class','book-container')
    div.innerHTML=`<h2>${booktitleinput.value}</h2>
    <h5>${bookauthorinput.value}</h5>
    <p>${bookdescriptioninput.value}</p>
<button onclick="deletebook(event)">Delete</button>`
  

    container.append(div)

    popupoverlay.style.display='none';
    popup.style.display='none';
})


function deletebook(event){
    event.target.parentElement.remove();
}

