import { useState } from "react";

function Counter() {
        const [count , setCount] =useState (0);

        return (
        <div style = {{marginTop:"20px"}}>
        <h2>Count Member: {count}</h2>
            <button onClick={() => setCount(count +1)}>Add Member </button>
            <button onClick={() => setCount (count -1)}>Remove Member</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}
export default Counter;