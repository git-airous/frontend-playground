import React, {useState} from 'react'
import './ColorPicker.css'

function ColorPicker() {
    const [color, setColor] = useState("#FFFFFF");

    const handleColorChange = (event) => {
        setColor(event.target.value);
    }

    const isDark = (hex) => {
        if (!hex) return false;

        // normalize input: remove leading # and expand shorthand
        hex = hex.replace(/^#/, '');
        if (hex.length === 3) {
            hex = hex.split('').map(ch => ch + ch).join('');
        }

        if (hex.length !== 6) {
            console.warn('isDark: invalid hex:', hex);
            return false;
        }

        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);

        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        // brightness is 0..255. threshold 128 is common.
        console.log(brightness);
        return brightness < 128;
    };


    return (
        <>
            <div className="color-picker-container">
                <h1>Color Picker</h1>
                <div className="color-display" style={{backgroundColor: color}}>
                    {isDark(color) ?
                        (<p className="for-dark-bg">Selected Color: {color}</p>) :
                        (<p className="for-light-bg">Selected Color: {color}</p>)
                    }
                </div>
                <p className="color-input-text">Select a Color:</p>
                <input type="color" value={color} onChange={handleColorChange}></input>
            </div>
        </>
    );
}

export default ColorPicker