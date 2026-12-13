#!/bin/bash

barcode=""
while read line ; do
    barcode="${barcode}${line}"
done < input.txt

deno part1.ts "${barcode}"

