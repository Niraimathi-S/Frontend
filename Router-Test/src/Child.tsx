import { PropsWithChildren, useState } from "react";

const Child = ({ setCount, count }: PropsWithChildren<{ setCount: React.Dispatch<React.SetStateAction<number>>, count: number }>) => {

    // const [count, setcount] = useState(0);

    return (
        <>
            <button onClick={() => setCount(prev => prev + 1)}>Child : {count}</button>
        </>
    )
}

export default Child;