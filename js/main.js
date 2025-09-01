var siteNameInput = document.getElementById("in1");
var urlNameInput = document.getElementById("in2");
var data =document.getElementById("tab");
var alerrt=document.getElementById("ale");
var backk =document.getElementById("he");


if(localStorage.getItem("sites",JSON.stringify(siteList)) !=null ){

    var siteList=  JSON.parse(localStorage.getItem("sites"));
    displaysites();
}
  else{
      var siteList=[];
  }
  function addSite(){
  if (validation(siteNameInput) && validation(urlNameInput)){
      var site={
        name:siteNameInput.value,
        url:urlNameInput.value,
    }
    siteList.push(site);
   console.log(siteList);
    localStorage.setItem("sites",JSON.stringify(siteList));
   removeValues();
   displaysites();
  }
  else{
     backk.classList.remove("d-none");
     backk.classList.add("d-flex"); 
  }
}

function removeValues(){
    siteNameInput.value=null;
    urlNameInput.value=null
}

function displaysites(){
  
     var cartoona =``;
     for( var i = 0 ; i < siteList.length ; i++){
        cartoona +=`
         <tr>
                <td class="py-3">${[i]}</td>
                <td>${siteList[i].name}</td>
                <td>  <a href=" ${siteList[i].url}" target="_blank"> <button class="btn1"> <i class="fa-solid fa-eye"></i> Visit</button> </a> </td>
                <td> <button class="btn2" onclick="deletSite(${i})"> <i class="fa-solid fa-trash"></i> Delete</button> </td>
                </tr>
        `;
     }
    data.innerHTML=cartoona;
}
function deletSite(deletindex){
    siteList.splice(deletindex,1);
    localStorage.setItem("sites",JSON.stringify(siteList));
    displaysites();
}

function validation(element){
          var regex={
        in1: /^\w{3,}(\s+\w+)*$/ ,
        in2:/^(https?:\/\/)[\w\-]+(\.[\w\-]+)+[/#?]?.*$/,
     }    
     if(regex[element.id].test(element.value)){
         element.classList.add("is-valid")
         element.classList.remove("is-invalid")
         return true;
     }
     else{
         element.classList.remove("is-valid")
         element.classList.add("is-invalid")
         return false;
     }
}


function remov(){
     backk.classList.add("d-none");
}