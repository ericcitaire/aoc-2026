#!/usr/bin/env python3

import sys


def parse_coords(coords):
    return list(map(int, coords.split(',')))


class Guide(dict):
    def __init__(self, instructions):
        self.instructions = instructions

    def __getitem__(self, key):
        for instruction in self.instructions:
            match instruction.split():
                case [location, "is", "at", coords] if location == key:
                    return list(map(int, coords.split(',')))
                case [location, "is", coords, "from", location_from] if location == key:
                    return [sum(x) for x in zip(self[location_from], list(map(int, coords.split(','))))]
                case [location, "is", "between", location_a, "and", location_b] if location == key:
                    return [sum(x) // 2 for x in zip(self[location_a], self[location_b])]



test = Guide([
    "X is at 123,456",
    "Y is -2,+8 from X",
    "Z is between X and Y",
])

assert test["X"] == [123, 456]
assert test["Y"] == [121, 464]
assert test["Z"] == [122, 460]


if len(sys.argv) != 2:
    raise Exception("Missing filename arg")


with open(sys.argv[1]) as file:
    g = Guide([line for line in file])

print(",".join(map(str, g["SHOVEL"])))