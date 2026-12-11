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
for ((i=1; i<=4; i++)) ; do
    assert_equals $(deno --allow-read part1.ts "example${i}.txt") "1"
done
for ((i=5; i<=8; i++)) ; do
    assert_equals $(deno --allow-read part1.ts "example${i}.txt") "2"
done
assert_equals $(deno --allow-read part1.ts "example9.txt") "5"
assert_equals $(deno --allow-read part1.ts "example10.txt") "30"

echo "Part 2"
for ((i=11; i<=14; i++)) ; do
    assert_equals $(deno --allow-read part2.ts "example${i}.txt") "1"
done
for ((i=15; i<=16; i++)) ; do
    assert_equals $(deno --allow-read part2.ts "example${i}.txt") "6"
done
assert_equals $(deno --allow-read part2.ts "example17.txt") "5"
assert_equals $(deno --allow-read part2.ts "example18.txt") "196"

