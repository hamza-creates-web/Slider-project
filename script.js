// firstly we have to select the 3 items in it..
const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.nextBtn');
const prevBtn = document.querySelector('.prevBtn');

// now i have to add the for each to iterate it over the array..
slides.forEach(function(slide,index)
{
  slide.style.left = `${index * 100}%`;
});

// now i have to add the click event to the next and as well as previous btn and increase and decrease counter..
let counter = 0;
nextBtn.addEventListener('click',function()
{
  counter++;
  movingBox();
});

// now again the same as for the previous button..
prevBtn.addEventListener("click",function()
{
  counter--;
  movingBox();
});

// now i have to make a function which uses css transform property to add it to the slide buttons..
function movingBox()
{
// checking after the ending od the silde show we move back to the first index..
// if(counter === slides.length)
// {
//   counter = 0;
// }

// if(counter<0)
// {
//   counter = slides.length-1;
// }

// now check where and when we need buttons..
if(counter<slides.length-1)
{
  nextBtn.style.display = 'block';
}
else{
  nextBtn.style.display = 'none';
}

// now checking the next button now..
if(counter>0)
  {
    prevBtn.style.display = 'block';
  } 
  else
  {
    prevBtn.style.display = 'none';
  }


  slides.forEach(function(item)
{
  item.style.transform = `translateX(-${counter*100}%)`;
})  
}

// now i have to remove the previous button by default form the browser openinig setup..
prevBtn.style.display = 'none';