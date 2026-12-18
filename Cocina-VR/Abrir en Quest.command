#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin:$HOME/Library/Android/sdk/platform-tools:$HOME/Downloads/platform-tools"
if ! command -v adb >/dev/null; then
 echo "Falta adb. Descarga SDK Platform-Tools para Mac y descomprime platform-tools en Descargas."
 echo 'https://developer.android.com/tools/releases/platform-tools/'
 exit 1
fi
echo "Conecta solo las Quest por USB de datos y acepta la depuración USB en las gafas."
if ! adb -d get-state; then
 echo "Comprueba el modo desarrollador y la autorización del Mac. Luego vuelve a abrir este archivo."
 exit 1
fi
adb -d reverse --no-rebind tcp:8765 tcp:8765
trap 'adb -d reverse --remove tcp:8765 || true' EXIT
echo "En el navegador de las Quest abre http://localhost:8765 y pulsa Entrar en VR."
echo "Para cerrar este servidor usa Control+C."
python3 servidor.py
