import sys


class CoverageError(Exception):
    pass


def fail(message: str) -> int:
    print(f"error: {message}", file=sys.stderr)
    return 1
