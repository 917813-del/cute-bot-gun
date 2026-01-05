let sonar = 0
let banana = 0
radio.onReceivedNumber(function (receivedNumber) {
    if (sonar) {
        servos.P1.setAngle(90)
    } else {
        servos.P1.setAngle(0)
    }
})
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(sonar)
})
radio.onReceivedString(function (receivedString) {
    if (banana) {
        servos.P1.setAngle(0)
    }
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("" + (banana))
})
basic.forever(function () {
    sonar = cuteBot.ultrasonic(cuteBot.SonarUnit.Centimeters)
    if (sonar < 15) {
        cuteBot.stopcar()
        servos.P1.setAngle(90)
    } else {
        cuteBot.motors(40, 40)
    }
})
basic.forever(function () {
    radio.setGroup(1)
})
