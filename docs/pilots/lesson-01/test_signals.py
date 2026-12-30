import runpy
import sys
import unittest
from pathlib import Path
from types import ModuleType, SimpleNamespace
from unittest.mock import Mock, call, patch


PILOT = Path(__file__).resolve().parent
SETUP = [call.light.off(), call.screen.clear(), call.speaker.set_volume(30), call.wait(700)]
LIGHT = [call.light.on("green"), call.wait(1200), call.light.off(), call.wait(350)]
SOUND = [call.speaker.beep(600, 500), call.wait(350)]
SCREEN = [call.screen.print("OK"), call.wait(2500)]


class SignalTest(unittest.TestCase):
    def assert_signal(self, program, expected_calls):
        device = Mock()
        module_names = ("pybricks", "pybricks.hubs", "pybricks.parameters", "pybricks.tools")
        modules = {name: ModuleType(name) for name in module_names}
        modules["pybricks.hubs"].EV3Brick = lambda: device
        modules["pybricks.parameters"].Color = SimpleNamespace(GREEN="green")
        modules["pybricks.tools"].wait = device.wait

        with patch.dict(sys.modules, modules):
            runpy.run_path(str(program), run_name="__main__")

        self.assertEqual(device.mock_calls, expected_calls)

    def test_setup_example_matches_guide_and_only_uses_the_screen(self):
        guide = (PILOT.parents[1] / "EV3-SETUP.md").read_text(encoding="utf-8")
        program = PILOT / "ready/main.py"
        code = program.read_text(encoding="utf-8")
        self.assertTrue(code.startswith("#!/usr/bin/env pybricks-micropython\n"))
        self.assertIn("```python\n" + code + "```", guide)
        self.assert_signal(program, [call.screen.clear(), call.screen.print("READY"), call.wait(5000)])

    def test_signal_a_flashes_before_beeping(self):
        self.assert_signal(PILOT / "signal-a/main.py", SETUP + LIGHT + SOUND + SCREEN)

    def test_signal_b_beeps_before_flashing(self):
        self.assert_signal(PILOT / "signal-b/main.py", SETUP + SOUND + LIGHT + SCREEN)


if __name__ == "__main__":
    unittest.main()
