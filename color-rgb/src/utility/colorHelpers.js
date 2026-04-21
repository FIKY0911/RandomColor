export const randomColorRGBValue = (max = 256) => {
    return Math.floor(Math.random() * max)
}

export const formatRGBString = (color) => {
    const { r, g, b } = color
    return `rgb(${r}, ${g}, ${b})`
}
