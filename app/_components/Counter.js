"use client";

import {useState} from "react";

export default function Counter(props) {
    const [count, setCount] = useState(0);
    return (
        <button onClick={() => setCount((count) => count + 1)}>
            {count}
        </button>
    )
}