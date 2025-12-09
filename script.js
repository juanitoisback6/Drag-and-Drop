const box = document.getElementById("draggableBox");
let isDragging = false;
let offSetX, offSetY;



 box.addEventListener("mousedown",(e)=>{

                    e.preventDefault();
          isDragging=true;
      
          

          const sisa = window.getComputedStyle(e.target);
console.log("x",sisa.left)
console.log("y",sisa.top)

console.log("box left C", e.clientX)
console.log("box Top C", e.clientY)
console.log("box left O", box.offsetLeft)
console.log("box Top O", box.offsetTop)

offSetX= e.clientX - box.offsetLeft;
offSetY= e.clientY - box.offsetTop;
console.log("offSetX", offSetX)
console.log("offSetY", offSetY)

document.addEventListener("mousemove", handleMouseMove);


 });

  function handleMouseMove(e) {
    if (!isDragging) return;  
     
    const newX = e.clientX - offSetX;
    const newY = e.clientY - offSetY;
     
    box.style.left = newX + 'px';
    box.style.top = newY + 'px';
}



document.addEventListener('mouseup', () => {
    if (isDragging) {
        isDragging = false;
         
        document.removeEventListener('mousemove', handleMouseMove);
    }
});