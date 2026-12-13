#!/bin/bash

declare -i n=0
while read line ; do
    n+=$(deno part1.ts "$line")
done < input.txt

echo $n
