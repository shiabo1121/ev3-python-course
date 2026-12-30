#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.tools import wait

ev3 = EV3Brick()
ev3.screen.clear()
ev3.screen.print("READY")
wait(5000)
