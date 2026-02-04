// Przycisk A - Tryb TURBO
input.onButtonPressed(Button.A, function () {
    radio.sendString("TURBO")
    basic.showIcon(IconNames.Butterfly)
    vibrate(100)
    basic.pause(200)
    basic.showIcon(IconNames.Happy)
})
// Przycisk B - Tryb TANIEC
input.onButtonPressed(Button.B, function () {
    radio.sendString("DANCE")
    basic.showIcon(IconNames.Diamond)
    vibrate(100)
    basic.pause(200)
    basic.showIcon(IconNames.Happy)
})
// Wibracje - funkcja pomocnicza
function vibrate (duration: number) {
    pins.digitalWritePin(DigitalPin.P12, 1)
    basic.pause(duration)
    pins.digitalWritePin(DigitalPin.P12, 0)
}
let yAxis = 0
let xAxis = 0
radio.setGroup(1)
basic.showIcon(IconNames.Happy)
// Konfiguracja pinów przycisków jako wejścia z pull-up
pins.setPull(DigitalPin.P13, PinPullMode.PullUp)
pins.setPull(DigitalPin.P14, PinPullMode.PullUp)
pins.setPull(DigitalPin.P15, PinPullMode.PullUp)
pins.setPull(DigitalPin.P16, PinPullMode.PullUp)
// Główna pętla - wysyłanie pozycji joysticka i sprawdzanie przycisków
basic.forever(function () {
    // Odczyt joysticka
    xAxis = pins.analogReadPin(AnalogPin.P1)
    yAxis = pins.analogReadPin(AnalogPin.P2)
    radio.sendValue("X", xAxis)
    basic.pause(20)
    radio.sendValue("Y", yAxis)
    // Sprawdzanie przycisków C, D, E, F (aktywne LOW - 0 gdy wciśnięte)
    if (pins.digitalReadPin(DigitalPin.P13) == 0) {
        radio.sendString("HORN")
        basic.showIcon(IconNames.Surprised)
        vibrate(200)
        basic.pause(300)
        basic.showIcon(IconNames.Happy)
    }
    if (pins.digitalReadPin(DigitalPin.P14) == 0) {
        radio.sendString("LIGHTS")
        basic.showIcon(IconNames.Heart)
        vibrate(50)
        basic.pause(50)
        vibrate(50)
        basic.pause(200)
        basic.showIcon(IconNames.Happy)
    }
    if (pins.digitalReadPin(DigitalPin.P15) == 0) {
        radio.sendString("SPIN")
        basic.showIcon(IconNames.Target)
        vibrate(300)
        basic.pause(200)
        basic.showIcon(IconNames.Happy)
    }
    if (pins.digitalReadPin(DigitalPin.P16) == 0) {
        radio.sendString("EMERGENCY")
        basic.showIcon(IconNames.No)
        vibrate(100)
        basic.pause(100)
        vibrate(100)
        basic.pause(200)
        basic.showIcon(IconNames.Happy)
    }
    basic.pause(80)
})
