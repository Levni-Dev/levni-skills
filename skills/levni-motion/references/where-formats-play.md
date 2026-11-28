# Where each format plays

None of the claims in this table was tested for this repository. They are common practice as of late 2026, marked **unverified**. Check the destination yourself before you promise a format to someone.

| format | plays in | does not play, or plays badly | status |
| --- | --- | --- | --- |
| **GIF** | GitHub README and issues, Slack, most email clients, browsers | some desktop email clients show only the first frame; 256 colours per frame, so gradients and grain band and files grow large | unverified |
| **Animated WebP** | current browsers, web pages you control | many email clients; some chat apps upload it as a still or a file | unverified |
| **MP4 (H.264)** | X (Twitter), LinkedIn, most social apps, web `<video>` | GitHub README images (GitHub plays uploaded videos in issues and comments, not as `![]()` images); email | unverified |
| **PNG frame sequence** | video editors, Remotion, Motion Canvas | anywhere as a single file | not a player format |
| **CSS sprite sheet** | web pages you control | anywhere you cannot add CSS | needs `prefers-reduced-motion` handling |

Practical rules:

- **GIF for README, Slack and email**, kept small: few frames, low fps, a small canvas, flat colours. `finish: "soft"` with heavy `grain`, `meshgrad` and crayon noise all grow GIFs; set a low `grain` or `"grain": 0` for GIF output.
- **Animated WebP for the web** when you control the page; give a still fallback.
- **X needs MP4 or GIF.** Make the MP4 from the frame sequence with a tool you already have.
- **The first frame is the poster.** Where a format does not play, the first frame is what people see. Make `t = 0` a good still.
