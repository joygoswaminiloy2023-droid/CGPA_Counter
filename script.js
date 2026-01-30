function field_increaser(){


let div= document.getElementById("section");
let n=document.getElementById("count").value;

div.innerHTML="";

for(let i=0;i<n;i++){

let div_1=document.createElement("div");

div_1.id = `subject-${i}`; 
div_1.className ="box flex flex-col gap-5 p-3 bg-gray-800 rounded-lg ";
 
div_1.innerHTML = `
  <div class="space-y-3">

      <input type="text"  required placeholder="Subject_name" 
           class="w-full rounded bg-gray-700 px-3 py-2">
    <input type="number" placeholder="Subject CGPA" 
           class="w-full rounded bg-gray-700 px-3 py-2" id="in_${i}">
    <input type="number" placeholder="Credit" 
           class="w-full rounded bg-gray-700 px-3 py-2" id="cre_${i}">
  </div>
`;



      div.appendChild(div_1);
};




}

//cgpa

function cgpa(){
let n=Number(document.getElementById("count").value);

let sum_s=0;
let sum_c=0;


for(let i=0;i<n;i++){
 const cg=Number(document.getElementById(`in_${i}`).value);
 const cre=Number(document.getElementById(`cre_${i}`).value);

let m=cg*cre;
sum_s+=m;
  sum_c+=cre;
}
const result=document.getElementById("result");

if(sum_c==0){
result.innerHTML="CGPA----";
}
else{
    let final_cg= (sum_s/sum_c).toFixed(2);
    result.innerHTML=`your CGPA:${final_cg}`;
}


}