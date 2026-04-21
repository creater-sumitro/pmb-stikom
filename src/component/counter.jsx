import { useState } from "react";

function Counter(){
  const [count, setCount] = useState(0);
  return(
    <div>
      <p>Hitungan Saat Ini: {count}</p>
      <button onClick={()=>setCount((count)=> count +1)}>
        Tambah Angka
      </button>
    </div>
  )
}
export default Counter;
