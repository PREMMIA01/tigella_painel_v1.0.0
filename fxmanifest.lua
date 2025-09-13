fx_version "bodacious"
game "gta5"
lua54 "yes"

shared_scripts {
    "shared.lua"
}

client_scripts {
    "@vrp/config/Native.lua",
    "@vrp/lib/Utils.lua",
    "client.lua"
}

server_scripts {
    "@vrp/config/Item.lua",
    "@vrp/lib/Utils.lua",
    "server.lua"
}

ui_page "html/index.html"

files {
    "html/index.html",
    "html/styles.css",
    "html/scripts.js"
}