import react from "react";

import Header from './components/Header.jsx';
import SearchBox from './components/SearchBox.jsx';

import "./App.css"

function App() {

    async function requestPlanes(inputs) {
        // send to server
        let planes = await fetch("/api/planes", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(inputs)
        });
        return await planes.json();
    }

  return (
    <>
        <Header></Header>
        <SearchBox getInputData={requestPlanes}></SearchBox>
    </>
  )
}

export default App
