# Portrait

The hero uses the real photograph only. Drop the original image here with this exact name:

```
public/images/haresh-katodiya.jpg
```

`.jpeg` and `.png` are also picked up automatically. No code changes or rebuild
configuration needed — the hero reads the file at runtime and applies its duotone
treatment, red glow and HUD chrome on top.

If the file is absent, the hero shows a designed monogram card with a one-click
"Set portrait" picker (a local preview of the same photo) instead of any generated
substitute.
