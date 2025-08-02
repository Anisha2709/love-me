const nobutton = document.getElementById("nope");
document.addEventListener("mousemove", (e) => {
  //get the details of where the cursor is moving
  const rect = nobutton.getBoundingClientRect(); //details of the nobutton
  //height,width dist from top and left of the viewport
  const distance = 100; //danger zone
  const dx = e.clientX - (rect.left + rect.width / 2); //x coordinate of the nobutton center
  const dy = e.clientY - (rect.top + rect.height / 2); //y coordinate of the nobutton center
  const dist = Math.sqrt(dx * dx + dy * dy); //distance formula
  if (dist < distance) {
    //if in danger zone
    const newX = Math.random() * (window.innerWidth - rect.width); // window.innerWidth - browser window size ,rect.width - width of the nobutton
    // window.innerWidth-rect.width - max x value so the nobutton stays within the screen
    const newY = Math.random() * (window.innerHeight - rect.height);
    nobutton.style.left = `${newX}px`; //center of the nobutton's new x coordinate
    nobutton.style.top = `${newY}px`;
  }
});

const yesbutton = document.getElementById("yes");
const result = document.getElementById("res");
const d=document.getElementById("i");
yesbutton.onclick = function changeBackground() {
  document.body.style.backgroundImage = "url(image2.png)";
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundAttachment = "fixed"; 
  d.style.display = "none"; // hide question + buttons
  result.style.display = "block"; 
  d.textContent="";
  result.textContent = "I Love you too💕";
  result.classList.add("show");
};
