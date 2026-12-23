import {useRef} from "react";
import "./SearchBox.css"

function SearchBox({getFormData}) {

    const formRef = useRef(null);

    function getForm() {
        let form = new FormData(formRef.current);
        console.log(form);
        return form;
    }

    return (
        <>
            <form ref={formRef}>
                <div className="formGroup">
                    <p>Search for an address:</p>
                    <input name="address" type="text" placeholder="123 Main St"/>
                </div>
                <div className="formGroup">
                    <p>Enter a radius to search within:</p>
                    <input name="radius" type="number" placeholder="5"/>
                </div>
                <div>
                    <button type="submit" onClick={() => getFormData(getForm())}>Search</button>
                </div>
            </form>
        </>
    );
}

export default SearchBox;