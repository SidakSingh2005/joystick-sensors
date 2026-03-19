let yVal = 0
let xVal = 0
let x = 2
let y = 2

basic.forever(function () {

    xVal = pins.analogReadPin(AnalogPin.P0)
    yVal = pins.analogReadPin(AnalogPin.P1)

    let moved = false

    // LEFT / RIGHT
    if (xVal > 600 && x < 4) {
        x = x + 1
        music.playTone(800, 50) // right sound
        moved = true
    }

    if (xVal < 400 && x > 0) {
        x = x - 1
        music.playTone(400, 50) // left sound
        moved = true
    }

    // UP / DOWN
    if (yVal > 600 && y < 4) {
        y = y + 1
        music.playTone(1000, 50) // down sound
        moved = true
    }

    if (yVal < 400 && y > 0) {
        y = y - 1
        music.playTone(200, 50) // up sound
        moved = true
    }

    // display
    basic.clearScreen()
    led.plot(x, y)

    basic.pause(150)
})