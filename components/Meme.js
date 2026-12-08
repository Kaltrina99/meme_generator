import React from "react"

export default function Meme() {
    const [meme, setMeme] = React.useState({
        topText: "",
        bottomText: "",
        randomImage: "https://i.imgflip.com/1bij.jpg"
    })
    const [allMemes, setAllMemes] = React.useState([])
    const [isLoading, setIsLoading] = React.useState(true)
    const [hasError, setHasError] = React.useState(false)
    const [requestId, setRequestId] = React.useState(0)

    React.useEffect(() => {
        let isMounted = true

        setIsLoading(true)
        setHasError(false)

        fetch("https://api.imgflip.com/get_memes")
            .then(response => {
                if (!response.ok) {
                    throw new Error("The meme service returned an error.")
                }
                return response.json()
            })
            .then(data => {
                if (
                    !data.success ||
                    !data.data ||
                    !Array.isArray(data.data.memes) ||
                    data.data.memes.length === 0
                ) {
                    throw new Error("The meme service returned an invalid response.")
                }
                if (isMounted) {
                    setAllMemes(data.data.memes)
                }
            })
            .catch(() => {
                if (isMounted) {
                    setHasError(true)
                }
            })
            .finally(() => {
                if (isMounted) {
                    setIsLoading(false)
                }
            })

        return () => {
            isMounted = false
        }
    }, [requestId])

    function getMemeImage() {
        if (allMemes.length === 0) {
            return
        }
        const randomNumber = Math.floor(Math.random() * allMemes.length)
        const url = allMemes[randomNumber].url
        setMeme(prevMeme => ({
            ...prevMeme,
            randomImage: url
        }))
    }

    function handleChange(event) {
        const {name, value} = event.target
        setMeme(prevMeme => ({
            ...prevMeme,
            [name]: value
        }))
    }
    
    return (
        <main>
            <section className="generator" aria-label="Meme generator">
                <div className="form">
                    <input
                        type="text"
                        placeholder="Top text"
                        aria-label="Top caption"
                        className="form--input"
                        name="topText"
                        value={meme.topText}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        placeholder="Bottom text"
                        aria-label="Bottom caption"
                        className="form--input"
                        name="bottomText"
                        value={meme.bottomText}
                        onChange={handleChange}
                    />
                    <button
                        type="button"
                        className="form--button"
                        onClick={getMemeImage}
                        disabled={isLoading || allMemes.length === 0}
                    >
                        Get a new meme image
                    </button>
                </div>
                {isLoading && <p className="status" role="status">Loading meme templates...</p>}
                {hasError && (
                    <div className="error" role="alert">
                        <p>We could not load meme templates. Check your connection and try again.</p>
                        <button
                            type="button"
                            className="retry--button"
                            onClick={() => setRequestId(previousId => previousId + 1)}
                        >
                            Try again
                        </button>
                    </div>
                )}
                <div className="meme">
                    <img src={meme.randomImage} className="meme--image" alt="Selected meme template" />
                    <h2 className="meme--text top">{meme.topText}</h2>
                    <h2 className="meme--text bottom">{meme.bottomText}</h2>
                </div>
            </section>
        </main>
    )
}