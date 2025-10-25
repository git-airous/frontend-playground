
function Button() {
    const imageURL = "./src/assets/Sainz_Williams_Side_FW47_GS_022725.webp"

    const handleClick = (e) => {
        e.target.style.display = "none";
    };

    return (
        <img onDoubleClick={(e) => handleClick(e)} src={imageURL}></img>
    );
}

export default Button