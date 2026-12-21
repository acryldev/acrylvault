# acrylvault films

Three silent HyperFrames films, rendered from real screenshots and captures on the desktop app and in the browser.

| Project | Length | Output in `docs/assets/site/` | What it shows |
|---|---|---|---|
| `acrylvault-explainer/` | 36 s, 1920 x 1080 | `how-it-works.mp4`, `how-it-works.jpg` | The explainer, rebranded for acrylvault: one master password, a key the server never sees, encrypted items, and Bitwarden apps on a server install. |
| `install-film/` | 30 s, 1280 x 720 | `install-film.mp4`, `install-film.jpg` | Install in 1, 2, 3: download, open and choose a password, add an item and connect Bitwarden. |
| `agent-film/` | 30 s, 1280 x 720 | `agent-film.mp4`, `agent-film.jpg` | Let an AI agent set it up: copy the prompt, the agent installs, you choose the password, the agent connects with a scoped key. |

Each project renders with HyperFrames 0.9.107:

```sh
cd video/<project>
npx --yes hyperframes@0.9.107 check
npx --yes hyperframes@0.9.107 render --crf 24 -o renders/<name>.mp4
```

The posters are extracted from the rendered films with `ffmpeg` (36 s explainer at 23 s, install film at 10.5 s, agent film at 22.5 s). All three render with `--crf 24`.
The films have no audio and use captions burned into the picture.
