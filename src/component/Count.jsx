import React from "react";

const Count = ({ count, setCount }) => {
    return (
        <div>
            <h1>Count: { count }</h1>

            <button onClick={ () => setCount(count + 1) }>
                Increase
            </button>

            <button onClick={ () => setCount(count > 0 ? count - 1 : 0) }>
                Decrease
            </button>

            <button onClick={ () => setCount(0) }>
                Reset
            </button>
        </div>
    );
};

export default Count;