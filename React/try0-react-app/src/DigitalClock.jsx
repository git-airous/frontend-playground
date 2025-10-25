import React, {useState, useEffect, useRef} from 'react'
import './DigitalClock.css'
import bgVideo from "./assets/digital_clock_background.mp4";

function DigitalClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000);  // inbuilt function that in our case does the thing in it in every 1000 ms

        return () => {
            clearInterval(intervalId);
        }
    }, []);

    function formatTime() {
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();

        const meridiem = hours >= 12 ? "PM" : "AM";

        hours = hours % 12 || 12;  // changing from military format

        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridiem}`;
    }

    function padZero(number) {
        return (number < 10 ? "0": "") + number;
    }

    // video
    const videoRef = useRef(null);
    const [muted, setMuted] = useState(true);

    const toggleMute = () => {
        const video = videoRef.current;
        video.muted = !video.muted;
        setMuted(video.muted);
    };

    return (<>
        <div className='clock-container'>
            <video
                className="background-video"
                ref={videoRef}
                src={bgVideo}
                autoPlay
                loop
                muted={true}
            />
            <div className='clock'>
                <span>{formatTime()}</span>
            </div>
            <div className='check-msg'>
                <p>Who is in control?</p>
            </div>
            <div className='mute-btn'>
                <button onClick={toggleMute}>{muted ? "🔇" : "🔊"}</button>
            </div>
        </div>
    </>);
}

export default DigitalClock
