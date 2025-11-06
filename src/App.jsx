import { useState } from 'react'
import './App.css'
import Buttons from './Buttons.jsx'
import Home from './Home.jsx'

function App() {
    const [circle, setCircle] = useState([])
    const [undoCircle, setUndoCircle] = useState([])
    const [visibility, setVisibility] = useState({
        reset: true, undo: true, redo: true
    })
    function createCircle(e) {
        setCircle(
            [...circle,
            { id: Date.now(), clientX: e.clientX, clientY: e.clientY, backgroundColor: getRandomColor() }]
        )
        if (circle.length >= 0) {
            setVisibility({ reset: false, undo: false, redo: true })
        }

    }
    function getRandomColor() {
        let acceptedOptions = "0123456789abcdef"
        let randomColor = "#"
        for (let i = 0; i < 6; i++) {
            randomColor += acceptedOptions[Math.floor(Math.random() * 16)]
        }
        return randomColor
    }
    function handleReset() {
        setCircle([])
        setVisibility({ reset: true, undo: true, redo: true })
    }
    function handleUndo() {
        if (circle.length >= 0) {
            setVisibility({ reset: false, undo: false, redo: false })
        }
        const copy = circle
        const lastDeletedCircle = copy.pop()
        //pushing the lastDeletedCircle into a new array called undoCircle
        setUndoCircle([...undoCircle, lastDeletedCircle])
    }
    function handleRedo() {
        const copy = undoCircle
        //removing the last circle from undo array and pushing it into the circle array
        const redoCircle = copy.pop()
        setCircle([...circle, redoCircle])
        if (copy.length == 0) {
            setVisibility({ reset: false, undo: false, redo: true })
        }

    }
    console.log("circle", circle);
    console.log("undoCircle", undoCircle);


    return (
        <>
            <Buttons handleReset={handleReset} handleUndo={handleUndo} handleRedo={handleRedo} visibility={visibility} />
            <Home createCircle={createCircle} />

            {circle.map(obj =>
                <div className='circle'
                    key={obj.id}
                    style={{
                        top: obj.clientY - 7.5 + "px",
                        left: obj.clientX - 7.5 + "px",
                        backgroundColor: obj.backgroundColor
                    }}>
                </div>
            )}
        </>
    )
}

export default App
