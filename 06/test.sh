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
assert_equals $(deno --allow-read part1.ts "example.txt") "6"

echo "Part 2"
assert_equals $(deno --allow-read part2.ts "example.txt" "11,20" "10,22" "12,20" "7") "12,22"
