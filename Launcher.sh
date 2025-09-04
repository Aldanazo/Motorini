#!/bin/bash
# Launcher para Motorini

# Nos aseguramos de estar en la carpeta del script
cd "$(dirname "$0")"

# Ejecutamos electron sin sandbox
ELECTRON_DISABLE_SANDBOX=1 npm start
