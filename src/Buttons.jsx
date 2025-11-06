export default function Buttons({ handleReset, handleUndo, handleRedo, visibility }) {
    return (
        <>
        <div className="btns">
            <button id="resetbtn" onClick={handleReset} disabled={visibility.reset}>Reset</button>
            <button id="undobtn" onClick={handleUndo} disabled={visibility.undo}>Undo</button>
            <button id="redobtn" onClick={handleRedo} disabled={visibility.redo}>Redo</button>
            </div>
        </>
    )
}