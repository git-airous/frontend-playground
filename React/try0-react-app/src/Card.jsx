import './Card.css'
import profilePic from './assets/Sainz_Williams_Side_FW47_GS_022725.webp'

function Card () {
    return (
        <div className="card">
            <img class="card-image" src={profilePic} alt="profile pic"></img>
            <h2 class="card-title">Zeno</h2>
            <p class="card-text">I am a human and i work hard</p>
        </div>
    );
}

export default Card