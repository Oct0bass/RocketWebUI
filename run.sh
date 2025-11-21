#!/bin/bash

cd $(dirname $0)
if [ $(dirname $(which python3)) != $(pwd)/env/bin ]; then
    source env/bin/activate
fi

if [[ $1 = "test" || ! -d /sys/class/gpio ]]; then
    export GPIOZERO_PIN_FACTORY=mock
    export GPIOZERO_MOCK_PIN_CLASS=mockpwmpin
fi

python3 main.py