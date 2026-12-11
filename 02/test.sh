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
assert_equals $(deno part1.ts obbvb) "16"

echo "Part 2"
assert_equals $(deno part2.ts vrvbvg) "33"
assert_equals $(deno part2.ts groovyyoyo) "55"
assert_equals $(deno part2.ts roygbvroygbvroygbv) "103"

