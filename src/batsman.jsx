import { useState } from "react"

export default function Batsman() {


    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);

    const handleSingles = () => {
        const updatedRuns = runs + 1;
        setRuns(updatedRuns)
    }

    const handleDoubles = () => {
        const updatedRuns = runs + 2;
        setRuns(updatedRuns)
    }

    const handleSix = () => {
        const updatedRuns = runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes);
        setRuns(updatedRuns);
    }
    return(
        <div>
            <h3>Player: Bangla Batsman</h3>

            {
                runs>=50 && <p>Congratulations: Half Century</p>
            }
            <p>Sixes: {sixes}</p>
            <h1>Score: {runs} </h1>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleDoubles}>Doubles</button>
            <button>Triples</button>
            <button>Fours</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}





// function useState(initialValue) {
//     let state = initialValue;
//     function setState(newValue) {
//         state = newValue;
//     }
//     return [state, setState]
// }