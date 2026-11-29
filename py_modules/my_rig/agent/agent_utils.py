from .agent_consts import ARCHITECTURES


def agent_name(machine: str, system: str) -> str:
    """The agent file for this platform; the zip ships one per built platform."""
    machine, system = machine.lower(), system.lower()
    name = f"myrig-{ARCHITECTURES.get(machine, machine)}-{system}"
    return name + ".exe" if system == "windows" else name


def printable_line(text: str, limit: int) -> str:
    """`text` without control characters, cut to `limit` characters."""
    return "".join(character for character in text if character.isprintable())[:limit]
