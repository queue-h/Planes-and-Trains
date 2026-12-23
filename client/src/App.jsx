import react from "react";

import Header from './components/Header.jsx';
import SearchBox from './components/SearchBox.jsx';

import "./App.css"

function App() {

    async function getFormData(form) {
        // send to server
        let planes = await fetch("/api/planes", {
            method: "POST",
            contentType: "application/json",
            body: JSON.stringify(form.entries())
        });

        return await planes.json();
    }

  return (
    <>
        <Header></Header>
        <SearchBox getFormData={getFormData}></SearchBox>
    </>
  )
}

export default App
