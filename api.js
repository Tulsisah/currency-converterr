/*const BASE_URL = 
"57ea1062765247126e88eee5";


const dropdowns = document.querySelector(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");



for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innertext = currCode;
        newOption.value = currCode;
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);

    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    element.parentElement.queryselector("img");
    img.src = newSrc;
};


btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = 1;
        
    }
    //console.log(fromCurr.value, toCurr.value);
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[toCurr.value.toLowerCase()];
    let finalAmount = amtVal * rate;
    msg.innertext = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
});
*/
const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") newOption.selected = true;
    if (select.name === "to" && currCode === "INR") newOption.selected = true;

    select.append(newOption);
  }

  select.addEventListener("change", evt => {
    updateFlag(evt.target);
  });
}

// Update flag
function updateFlag(element) {
  const code = element.value;
  const cc = countryList[code];
  const img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${cc}/flat/64.png`;
}

// Convert
btn.addEventListener("click", async evt => {
  evt.preventDefault();
  let amount = document.querySelector(".amount input");
  let val = amount.value;
  if (!val || val < 1) {
    val = 1;
    amount.value = 1;
  }

  const url = `${BASE_URL}/currencies/${fromCurr.value.toLowerCase()}.json`;
  const res = await fetch(url);
  const data = await res.json();
  const rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
  const final = (val * rate).toFixed(2);

  msg.innerText = `${val} ${fromCurr.value} = ${final} ${toCurr.value}`;
});
