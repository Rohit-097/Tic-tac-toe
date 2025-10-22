import React from "react";
import "../App.css";

const Squares = (props) => {
    return (
        <div className="squares" onClick={props.onclick}>
            <h1>{props.title}</h1>
        </div>
    )
}

export default Squares;