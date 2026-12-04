let bills =
JSON.parse(
localStorage.getItem("bills") || "[]"
);

function saveBills(){

 localStorage.setItem(
  "bills",
  JSON.stringify(bills)
 );

 renderBills();
 calculateTotals();
}

function addBill(){

 const bill={
  id:crypto.randomUUID(),
  name:name.value,
  amount:Number(amount.value),
  dueDay:Number(dueDay.value),
  paycheck:paycheck.value,
  recurring:recurring.checked,
  paid:false
 };

 bills.push(bill);

 saveBills();

 name.value="";
 amount.value="";
 dueDay.value="";
}

function deleteBill(id){

 bills =
 bills.filter(
 b=>b.id!==id
 );

 saveBills();
}

function togglePaid(id){

 const bill =
 bills.find(
 b=>b.id===id
 );

 if(bill){
  bill.paid=!bill.paid;
 }

 saveBills();
}

function renderBills(){

 billList.innerHTML="";

 bills.forEach(b=>{

  const div =
  document.createElement("div");

  div.className="bill";

  div.innerHTML=
  `
  <input type="checkbox"
  ${b.paid?"checked":""}>

  <span class="${b.paid?"paid":""}">
  ${b.name}
  </span>

  <span>
  $${b.amount.toFixed(2)}
  </span>

  <span>
  Due ${b.dueDay}
  </span>

  <button class="danger">
  Delete
  </button>
  `;

  div.querySelector("input")
  .onclick=()=>togglePaid(b.id);

  div.querySelector("button")
  .onclick=()=>deleteBill(b.id);

  billList.appendChild(div);
 });

}

function calculateTotals(){

 const pay7 =
 Number(check7.value)||0;

 const pay21 =
 Number(check21.value)||0;

 const bills7 =
 bills.filter(
 b=>b.paycheck==="7"
 )
 .reduce(
 (a,b)=>a+b.amount,
 0
 );

 const bills21 =
 bills.filter(
 b=>b.paycheck==="21"
 )
 .reduce(
 (a,b)=>a+b.amount,
 0
 );

 remaining7.textContent=
 "$"+
 (pay7-bills7)
 .toFixed(2);

 remaining21.textContent=
 "$"+
 (pay21-bills21)
 .toFixed(2);
}

check7?.addEventListener(
"input",
calculateTotals
);

check21?.addEventListener(
"input",
calculateTotals
);

if(
 localStorage.getItem(
 "installGuideSeen"
 )==="true"
){
 installCard.style.display="none";
}

hideInstallGuide.onclick=()=>{

 installCard.style.display="none";

 localStorage.setItem(
 "installGuideSeen",
 "true"
 );
};

if(
 "serviceWorker"
 in navigator
){
 navigator.serviceWorker
 .register("sw.js");
}

renderBills();
calculateTotals();