GOAL:    a visitor to acryl.dev/acrylvault understands in half a minute why the server can keep secrets it
         cannot read: a master password becomes a key it never sees; the user key is wrapped and unlocks the
         vault; the server checks what it cannot read; the same items open in Bitwarden apps; the server
         holds nothing but ciphertext.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps, silent (autoplays muted, looped on the page).
         Rendered to docs/assets/site/how-it-works.mp4 (--crf 26), poster how-it-works.jpg at 23 s.
TIME:    36 s. 0-2 s opening frame (acrylvault app icon, wordmark "acrylvault · your secrets, yours alone",
         "Encrypted at rest. Blind by design."), then the story from 2 s:
         A password -> exportKey (server stores no verifier),
         B wrap one user key, derive the rest,
         C the server checks what it cannot read,
         D any Bitwarden app pointed at the vault opens the same encrypted items,
         E "Zero plaintext bytes. Nothing to leak.", then the opening frame again.
         Last frame equals the first.
LOOK:    acryl.dev light ground, 48 px grid, Manrope captions, DM Mono labels, spectrum on one caption word,
         card outlines, and the acrylvault app icon.
TRUTH:   every label is a real property of acrylvault: the web client uses OPAQUE for login (no password hash),
         the user key is wrapped and encrypted on the device, the server stores ciphertext only, and the same
         items open in Bitwarden apps once pointed at the vault. No timing numbers, no benchmark claims.
         Silent because it loops on the page.
