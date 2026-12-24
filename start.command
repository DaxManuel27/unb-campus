#!/bin/bash
# Serves the campus on this computer only and opens it in the browser. Close this window to stop.
cd "$(dirname "$0")/site" || exit 1
PORT=8765
(sleep 1; open "http://localhost:$PORT/") &
exec python3 -m http.server "$PORT" --bind 127.0.0.1
