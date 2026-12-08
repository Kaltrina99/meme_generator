import React from "react"

export default function Header() {
    return (
        <header className="header">
            <img 
                src="./images/troll-face.png" 
                className="header--image"
                alt=""
            />
            <h1 className="header--title">Meme Generator</h1>
            <p className="header--project">Make it yours</p>
        </header>
    )
}