import {useRef} from "react";
import "./SearchBox.css"

function SearchBox({getInputData}) {

    const addrRef = useRef(null);
    const radiusRef = useRef(null);

    function getInputs() {
        return {address: addrRef.current.value, radius: radiusRef.current.valueAsNumber};
    }

    return (
        <>
            <div className="formGroup">
                <p>Search for an address:</p>
                <input ref={addrRef} name="address" type="text" placeholder="123 Main St"/>

                <p>Enter a radius to search within (km):</p>
                <input ref={radiusRef} name="radius" type="number" placeholder="5"/>
            </div>
            <div>
                <button type="submit" onClick={() => getInputData(getInputs())}>Search</button>
            </div>
        </>
    );
}

export default SearchBox;