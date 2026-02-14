const screen = document.querySelector(".sketch-screen");

function grid(size){
  for(let i=0; i<size; i++){
    let column = document.createElement("div");
    column.classList.add("column");
    for(let j=1; j<=size; j++){
      let row = document.createElement("div");
      row.classList.add("row");
      row.style.border = "1px solid black";
      column.appendChild(row);
      row.innerText = (size*i)+j;
    }
    screen.appendChild(column);
  }
};

grid(16);

screen.addEventListener("mouseover", (event) => {
  event.target.style.color = "purple";
  event.target.style.backgroundColor = "purple";
});

const reset = document.getElementById("reset");

reset.addEventListener("click", () => {
  const rows = document.querySelectorAll(".row");

  rows.forEach(row => {
    row.style.backgroundColor = "white";
    row.style.color = "black";
  });
});

const newGrid = document.getElementById("new-grid");

newGrid.addEventListener("click", () => {
  let newSize = Number(prompt("Enter a new size for the grid", "16"));
  let rows = document.querySelectorAll(".row");
  rows.forEach(row => {
    row.remove();
  });
  let columns = document.querySelectorAll(".column");
  columns.forEach(column => {
    column.remove();
  })
  console.log(typeof newSize);
  console.log(newSize);
  while(newSize >= 100){
    alert("Your grid size should be less than 100");
    newSize = Number(prompt("Enter a new size for the grid", "16"));
  }
  grid(newSize);
  row.style.backgroundColor = "white";
  row.style.color = "black";
});