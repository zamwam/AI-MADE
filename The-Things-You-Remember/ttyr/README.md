# The Things You Remember

A first-person psychological horror game. Headphones on, lights off.

## Play
    node server.js        # then open http://localhost:8080
Opening `index.html` directly also works. No install is needed to play: `dist/game.js` is prebuilt.
Use a desktop browser with a keyboard and mouse (Chrome, Edge or Firefox).

## Controls
WASD move · Shift run · Ctrl or C crouch · Space jump · E use · F flashlight
Tab belongings · J journal · Esc pause · drag to rotate an examined item

**Ctrl+W closes a browser tab.** Crouch with C, or use Settings > Toggle fullscreen (Chrome/Edge then captures Ctrl+W).

## Edit and rebuild
    npm install && npm run build

Tuning lives in `src/config.js` (speeds, anomaly frequency, sighting spacing, default settings).

| File | Module |
|---|---|
| main.js | Game engine, input, camera setup |
| player.js | Player controller and camera motion |
| environment.js | House, doors, props |
| interaction.js | Interaction manager and item inspection |
| inventory.js | Inventory and evidence journal |
| distortion.js | Reality distortion manager (41 anomalies) |
| director.js | Psychological horror director |
| entity.js | Entity AI |
| audio.js / lighting.js | Audio and lighting managers |
| story.js / content.js | Story manager and all written text |
| save.js / ui.js | Save and UI managers |

## Tests
`test/play.js` drives a full playthrough and all endings in headless Chrome (`node test/play.js`).
The path to Chrome is set in `test/shot.js`.
