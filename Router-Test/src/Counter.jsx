const Counter = () => {
    return(
            <button onClick={() => setCount(prev => prev + 1)}>Child : {count}</button>
    )
}