var ul=document.getElementById("ul");
        var input=document.getElementById("txt");

        function addtask(){
            if(input.value==""){
                alert("Enter the task")
                }
            else{
                let li=document.createElement("li")
                li.innerHTML=`
                <div class="scriptdiv">
                <div class="div2">
                <input type="checkbox" id="check">
                <span>${input.value}</span>
                </div>
               
                <div class="div3">
                <button id="EDIT">Edit</button>
                </div>
                <div class="div4">
                <button id="DELETE">Delete</button>
                </div>
          
                </div>
                `
                ul.appendChild(li);
                 input.value="";
                }
               set(); 
            }
          
           ul.addEventListener("click",function(e){
            if(e.target.id=="DELETE"){
                e.target.parentElement.parentElement.remove();
            }
            else if(e.target.id=="EDIT"){
                let li=e.target.parentElement.parentElement
                let p=li.querySelector("span");
                p.style.border="none";
                p.contentEditable=true;
                p.focus(); //automatically puts the typing cursor inside that span
               set();
            }
           });
           function set(){
            localStorage.setItem("storeddata",ul.innerHTML);
           }
           function get(){
            ul.innerHTML=localStorage.getItem("storeddata");
            }
            get();
