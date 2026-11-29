import unittest

from my_rig.agent.agent_utils import agent_name


class AgentNameTests(unittest.TestCase):
    def test_each_platform_names_its_agent_like_the_release_files(self) -> None:
        for machine, system, name in [
            ("x86_64", "Linux", "myrig-x86_64-linux"),
            ("AMD64", "Windows", "myrig-x86_64-windows.exe"),
            ("aarch64", "Linux", "myrig-aarch64-linux"),
            ("riscv64", "Linux", "myrig-riscv64-linux"),
        ]:
            with self.subTest(machine=machine, system=system):
                self.assertEqual(agent_name(machine, system), name)
