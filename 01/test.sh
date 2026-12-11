#!/bin/bash

function assert_equals() {
    if [[ "$1" == "$2" ]] ; then
        echo "OK"
    else
        echo "FAILED: '$1' != '$2'"
        exit 1
    fi
}

echo "Part 1"
assert_equals $(./part1.sh example.txt) "186276"

echo "Part 2"
assert_equals $(./part2.sh example.txt) "193050"

