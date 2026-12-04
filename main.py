def on_received_number(receivedNumber):
    global Numero
    Numero = receivedNumber
radio.on_received_number(on_received_number)

def on_button_pressed_a():
    pass
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_sound_loud():
    global Numero
    radio.send_number(1)
    Numero = 1
input.on_sound(DetectedSound.LOUD, on_sound_loud)

def on_logo_touched():
    global Numero
    radio.send_number(0)
    Numero = 0
input.on_logo_event(TouchButtonEvent.TOUCHED, on_logo_touched)

Numero = 0
input.set_sound_threshold(SoundThreshold.LOUD, 255)
radio.set_group(255)
if (0) == (1):
    for index in range(2):
        basic.show_leds("""
            . # # # .
            # . . . #
            # . # . #
            # . . . #
            . # # # .
            """)
        basic.show_leds("""
            . . . . .
            . . . . .
            # # # # #
            . . . . .
            . . . . .
            """)
    basic.show_leds("""
        . # # # .
        # . . . #
        # . # . #
        # . . . #
        . # # # .
        """)
    Numero = 100

def on_forever():
    global Numero
    if Numero == 0:
        basic.show_leds("""
            . . . . .
            . . . . .
            # # # # #
            . . . . .
            . . . . .
            """)
        music.play(music.create_sound_expression(WaveShape.SINE,
                3041,
                3923,
                59,
                255,
                500,
                SoundExpressionEffect.VIBRATO,
                InterpolationCurve.LINEAR),
            music.PlaybackMode.IN_BACKGROUND)
        Numero = 100
        basic.pause(100)
        basic.show_leds("""
            . # # # .
            # . . . #
            # . # . #
            # . . . #
            . # # # .
            """)
    if Numero == 1:
        basic.show_leds("""
            . . . . .
            . # # # .
            # . . . #
            . # # # .
            . . . . .
            """)
        music.play(music.builtin_playable_sound_effect(soundExpression.sad),
            music.PlaybackMode.UNTIL_DONE)
        Numero = 100
        basic.show_leds("""
            . # # # .
            # . . . #
            # . # . #
            # . . . #
            . # # # .
            """)
basic.forever(on_forever)
