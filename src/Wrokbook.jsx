import React from 'react'

const Wrokbook = () => {
    const array=[5,10,15];
   const doubled= array.map((i=>i*2))
    console.log(doubled);
    const result=array.filter((num)=>num!==10);
    console.log(result);
    

    
    
  return (
    <div>
      
    </div>
  )
}

export default Wrokbook
