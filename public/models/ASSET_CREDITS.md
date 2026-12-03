# 3D asset credits

All models are CC-BY-4.0 — attribution required.

| File | Title | Author | License | Source |
| --- | --- | --- | --- | --- |
| stethoscope.glb | Doctor's Stethoscope | Vera4Art | CC-BY-4.0 | https://sketchfab.com/3d-models/doctors-stethoscope-3bef1be839834f4f9ad7ff8731d90602 |
| tooth.glb | Teeth | rakibjuhzdxfv | CC-BY-4.0 | https://sketchfab.com/3d-models/teeth-00e159843a6147719ac17703e086a390 |
| dental-handpiece.glb | Dental High Speed Handpiece | M.S.H1970 | CC-BY-4.0 | https://sketchfab.com/3d-models/dental-high-speed-handpiece-bf2321e3b9a440e894539fc711aeb37c |

## Optimization log (Dec 2026)

- `dental-handpiece.glb`: 81.6 MB → 16.4 MB. Removed unused attributes, joined 14 primitives into one mesh, welded vertices, quantized geometry (`KHR_mesh_quantization`), converted textures to WebP, simplified at ratio 0.3 with 0.1% error tolerance.
- `tooth.glb`: 7.2 MB → 1.8 MB. Quantized geometry, welded vertices, simplified at ratio 0.5 with 0.1% error tolerance.
- `stethoscope.glb`: 246 KB, unchanged.
- Original files are kept in `model-source/` (not shipped in `dist/`).
- Runtime decoders are not required: quantization and WebP are natively supported by three.js `GLTFLoader`.
