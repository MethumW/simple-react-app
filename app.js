const { useState, useEffect } = React;

function Counter() {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState('');

    useEffect(() => {
        // Update message based on count
        if (count === 0) {
            setMessage('Start counting!');
        } else if (count > 0) {
            setMessage('Great! Keep going!');
        } else {
            setMessage('Negative numbers are cool too!');
        }
    }, [count]);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    const reset = () => {
        setCount(0);
    };

    const getMessageClass = () => {
        if (count === 0) return 'info';
        if (count > 0) return 'success';
        return 'warning';
    };

    return (
        <div className="container">
            <h1>Simple React Counter</h1>
            <div className="counter">{count}</div>
            <div className="button-group">
                <button className="increment" onClick={increment}>
                    Increment
                </button>
                <button className="decrement" onClick={decrement}>
                    Decrement
                </button>
                <button className="reset" onClick={reset}>
                    Reset
                </button>
            </div>
            {message && (
                <div className={`message ${getMessageClass()}`}>
                    {message}
                </div>
            )}
        </div>
    );
}

// Render the app
ReactDOM.render(<Counter />, document.getElementById('root'));
