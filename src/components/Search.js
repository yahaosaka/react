import React from "react";

function Searh({
    onchangesearch
}) {
    return (
        <div className="search__el">
            <input
                onChange={(e) => onchangesearch(e.target.value)}
                />
        </div>
    )
}

export default Searh;