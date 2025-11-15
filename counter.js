document.addEventListener('DOMContentLoaded',()=>{
   const counter = document.getElementById('counter-display') 
   const increment = document.getElementById('increment')
   const reset = document.getElementById('reset-btn')
   const decrement = document.getElementById('decrement')
   let count = parseInt(localStorage.getItem("count")) || 0;
   counter.innerHTML = count
  // function for update count value
    const updateDisplay = ()=>{
        localStorage.setItem("count",count);
        counter.innerHTML = count
    }
  
// function for increase count value
   increment.onclick =() => {
    count++
    updateDisplay()
    }

// function for decrease count value
    decrement.onclick =() => {
    count--
    updateDisplay()
    }

// function count equal zero
    reset.onclick =() => {
    count = 0
    updateDisplay()
    }

})