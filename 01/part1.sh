#!/bin/bash

sort "$1" \
    | uniq -c \
    | sort -n \
    | tail -3 \
    | awk 'BEGIN { s = 1 } { s = s * $2 } END { print s }'
