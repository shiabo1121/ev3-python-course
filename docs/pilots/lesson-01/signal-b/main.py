#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.parameters import Color
from pybricks.tools import wait

ev3 = EV3Brick()
ev3.light.off()
ev3.screen.clear()
ev3.speaker.set_volume(30)
wait(700)

# 发声
ev3.speaker.beep(600, 500)
wait(350)

# 亮灯
ev3.light.on(Color.GREEN)
wait(1200)
ev3.light.off()
wait(350)

# 显示 OK
ev3.screen.print("OK")
wait(2500)
