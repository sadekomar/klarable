# Social avatar

`avatar-400.png` (upload this) and `avatar-800.png`: the Coursed K alone, ink on a white tile
(the app-icon master, cap 0.62), for LinkedIn, X and any other profile picture. The furthest ink is
0.39 of the side from the centre, so the K stays whole when a platform crops it to a circle. Never
the wordmark or the crew as the avatar.

`fonts/`: stock IBM Plex Sans TTFs (OFL, licence included). `build/logo.py` outlines the product-lockup
descriptors from `IBMPlexSans-SemiBold.ttf`; use them in tools that need TTF rather than woff2.

There is no social card template in the kit (v1.3): cards and pages are built by whoever builds them,
from the logo files, tokens and wall.

Rebuild: `python3 build/logo.py` (avatars), `python3 build/type.py` (fonts).
