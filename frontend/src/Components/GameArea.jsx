import { useState } from "react";
import styles from "./GameArea.module.css";

function GameArea() {
    const [clickPos, setClickPos] = useState(null);
    const handleClick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setClickPos({x, y});
    }
    return(
        <div className={styles.gamearea} onClick={handleClick}>
            {clickPos && (
                <div 
                    className={styles.circle}
                    style={{
                        left: clickPos.x,
                        top: clickPos.y
                    }}
                />
            )}
        </div>
    )
}
export default GameArea