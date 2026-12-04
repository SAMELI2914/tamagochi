radio.onReceivedNumber(function (receivedNumber) {
    Numero = receivedNumber
})
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(2)
    Numero = 2
})
input.onSound(DetectedSound.Loud, function () {
    radio.sendNumber(1)
    Numero = 1
})
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    radio.sendNumber(0)
    Numero = 0
})
let Coin_flip = 0
let Shake = 0
let Numero = 0
input.setSoundThreshold(SoundThreshold.Loud, 255)
radio.setGroup(255)
for (let index = 0; index < 2; index++) {
    basic.showLeds(`
        . # # # .
        # . . . #
        # . # . #
        # . . . #
        . # # # .
        `)
    basic.showLeds(`
        . . . . .
        . . . . .
        # # # # #
        . . . . .
        . . . . .
        `)
}
basic.showLeds(`
    . # # # .
    # . . . #
    # . # . #
    # . . . #
    . # # # .
    `)
Numero = 100
basic.forever(function () {
    if (input.isGesture(Gesture.Shake)) {
        if (Shake == 1) {
            Coin_flip = randint(1, 2)
            for (let index = 0; index < 2; index++) {
                basic.showLeds(`
                    . . # . .
                    . # . # .
                    # . . . #
                    . # . # .
                    . . # . .
                    `)
                basic.pause(200)
                basic.showLeds(`
                    . . . . .
                    . . # . .
                    . # . # .
                    . . # . .
                    . . . . .
                    `)
            }
            if (Coin_flip == 1) {
                basic.showLeds(`
                    . . # . .
                    . # # # .
                    # # # # #
                    . # # # .
                    . . # . .
                    `)
            }
            if (Coin_flip == 2) {
                basic.showLeds(`
                    . . . . .
                    . . # . .
                    . # # # .
                    . . # . .
                    . . . . .
                    `)
            }
        }
    }
})
basic.forever(function () {
    if (Numero == 0) {
        basic.showLeds(`
            . . . . .
            . . . . .
            # # # # #
            . . . . .
            . . . . .
            `)
        music.play(music.createSoundExpression(WaveShape.Sine, 3041, 3923, 59, 255, 500, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        Numero = 100
        basic.pause(100)
        basic.showLeds(`
            . # # # .
            # . . . #
            # . # . #
            # . . . #
            . # # # .
            `)
    }
    if (Numero == 1) {
        basic.showLeds(`
            . . . . .
            . # # # .
            # . . . #
            . # # # .
            . . . . .
            `)
        music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.UntilDone)
        Numero = 100
        basic.showLeds(`
            . # # # .
            # . . . #
            # . # . #
            # . . . #
            . # # # .
            `)
    }
    if (Numero == 2) {
        basic.showString("GAME!")
        Shake = 1
        pauseUntil(() => true)
        Numero = 100
    }
})
