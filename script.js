// add student table

const form = document.getElementById("resultForm");


function getRecords(){
    return JSON.parse(localStorage.getItem("records")) || [];
}

function setRecords(records){
    localStorage.setItem("records",JSON.stringify(records));
}

if(form){
    form.addEventListener("submit",(e)=>{
        e.preventDefault();
        
        const roll = document.getElementById("roll").value.trim();
        const name = document.getElementById("name").value.trim();
        const dob = document.getElementById("dob").value;
        const score = Number(document.getElementById("score").value);
        
        if(score<0 || score>100){
            alert("Invalid score");
            return;
        }

        const record= {
            roll,
            name,
            dob,
            score,
            status:(score>=33)?"Pass ":"Fail "
        }

        const records=getRecords();
        records.push(record);
        console.log(records);
        setRecords(records);
        
        alert("Student added successfully");
  
        form.reset();
    })
}



const tableBody=document.getElementById("resultTableBody");
const emptyMsg=document.getElementById("emptyMsg");

if(tableBody){
    const records=getRecords();
    
    if(records.length==0){
        emptyMsg.classList.remove("d-none");
    }
    
    records.forEach((record,index)=>{
        const row=document.createElement("tr");
        row.innerHTML=`
            <td>${record.roll}</td>
            <td>${record.name}</td>
            <td>${record.dob}</td>
            <td>${record.score}</td>
            <td class="${record.score >= 40 ? 'text-success' : 'text-danger'} fw-bold">
                ${record.status}
            </td>
        `;
        tableBody.appendChild(row);
    })
}