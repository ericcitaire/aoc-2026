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
assert_equals $(deno part1.ts "[9] [*9] [/2] [1->9] [oct] [bksp]") "4268"

echo "Part 2"
