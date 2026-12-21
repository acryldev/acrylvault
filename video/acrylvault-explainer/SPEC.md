GOAL:    a visitor to acryl.dev/acrylvault understands in half a minute why the server can keep secrets it
         cannot read: a master password becomes a key it never sees; the user key is wrapped and unlocks the
         vault; the server checks what it cannot read; the same items open in Bitwarden apps on a server
         install; the server stores ciphertext and only a peppered password verifier.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps, silent (autoplays muted, looped on the page).
         Rendered to docs/assets/site/how-it-works.mp4 (--crf 24), poster how-it-works.jpg at 23 s.
TIME:    36 s. 0-2 s opening frame (acrylvault app icon, wordmark "acrylvault · your secrets, yours alone",
         "Encrypted at rest. Blind by design."), then the story from 2 s:
         A password -> exportKey (server stores a peppered password verifier, never the password),
         B wrap one user key, derive the rest,
         C the server checks what it cannot read,
         D on a server install, any Bitwarden app pointed at the server URL opens the same encrypted items
           (a phone cannot reach a desktop install, which listens on loopback with a localhost certificate),
         E "Zero plaintext stored." (no "nothing to leak"), then the opening frame again.
         Last frame equals the first.
LOOK:    acryl.dev light ground, 56 px grid, Manrope captions, DM Mono labels, spectrum on one caption word,
         card outlines, and the acrylvault app icon.
TRUTH:   every label is a real property of acrylvault: the web client uses OPAQUE so the password is never sent;
         the server still stores passwordVerifier = scrypt(salt, HMAC-SHA256(pepper, masterPasswordHash)).
         The random 32-byte pepper and OPAQUE setup live in secrets.json (0600), apart from the vault data,
         so a stolen vault database alone cannot test password guesses against the verifier; an attacker
         with both the database and the server secrets can guess weak master passwords offline. The user
         key is wrapped and encrypted on the device, the server stores ciphertext, and on a server install
         the same items open in Bitwarden apps once pointed at the server URL. No timing numbers, no
         benchmark claims. Silent because it loops on the page.
