
// random color generator
export const randomColor = (max) => {
    return Math.floor(Math.random() * max)
}

// random rgb color

export const handleRandomColorRgb = () => {
    const r = randomColor(256)
    const g = randomColor(256)
    const b = randomColor(256)
    return `rgb(${r}, ${g}, ${b})`
}

// random hex color
export const handleRandomColorHex = () => {
    const chars = '0123456789ABCDEF'
    let hex = '#'
    for(let i = 0; i < 6; i++){
        hex += chars[randomColor(16)]
    }
    return hex
}


