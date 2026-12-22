#!/bin/sh
# Optional. The precompiled game already ships in site/assets/.
set -eu
cd "$(dirname "$0")"
mkdir -p build
zig c++ -target wasm32-freestanding -nostdlib -fno-exceptions -fno-rtti -std=c++17 -O3 -I core core/Bridge.cpp -c -o build/bridge.o
zig wasm-ld --allow-undefined --no-entry --export=order --export=wallet --export=restore --export=record --export=inspect --export=tapeData --export=tapeSize --export=message --export=soundCount --export=audioData --export=atlas --export=parts --export=lensRange --export=traffic --export=walkers --export=joints --export=yardParts --export=update --export=statusData --export=thrills build/bridge.o -o build/game.wasm
cp build/game.wasm site/assets/game.wasm

zig c++ -target wasm32-freestanding -nostdlib -fno-exceptions -fno-rtti -std=c++17 -O3 -ffast-math -c core/Software.cpp -o build/software.o
zig wasm-ld --no-entry --export=begin --export=shade --export=screen --export=matrices --export=paint --export=draw --export=__heap_base build/software.o -o site/assets/software.wasm
