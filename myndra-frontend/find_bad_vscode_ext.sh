#!/bin/bash

# Get all installed extensions
extensions=($(code --list-extensions))

# Function to test a list of extensions
test_extensions() {
    local test_exts=("$@")
    code --disable-extensions "${test_exts[@]}"
    echo "VS Code launched with ${#test_exts[@]} extensions disabled. Test typing and press Enter when done."
    read
}

# Binary search function
binary_search() {
    local exts=("$@")
    if [ ${#exts[@]} -le 1 ]; then
        echo "Problematic extension might be: ${exts[0]}"
        return
    fi

    local mid=$(( ${#exts[@]} / 2 ))
    local first_half=("${exts[@]:0:$mid}")
    local second_half=("${exts[@]:$mid}")

    echo "Testing first half..."
    test_extensions "${first_half[@]}"
    read -p "Did typing work? (y/n) " ans
    if [ "$ans" = "y" ]; then
        binary_search "${second_half[@]}"
    else
        binary_search "${first_half[@]}"
    fi
}

binary_search "${extensions[@]}"
