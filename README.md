# HoloButton

An interactive holographic button for Framer. It tilts in 3D toward your pointer, shifts its light with the cursor, and squishes on press. Five visual presets, all in one code component.

By Mehul Chauhan. Free and open source (MIT).

## Use it in Framer

1. In Framer, open **Assets > Code > New File**.
2. Paste the contents of [`HoloButton.tsx`](HoloButton.tsx) and save.
3. Drag **HoloButton** from the Assets panel onto your canvas and tweak it in the properties panel.

## Features

- 5 presets: Aurora, Chrome, Neon, Glass, Glow Core
- Primary / Secondary tone and a Ghost (transparent) mode
- Pointer-driven 3D tilt and moving light, with a press-down scale effect
- Custom background color and fully custom shadow (color, blur, offset, spread)
- Font, size, color, uppercase and padding controls

## Property controls

| Property | Type | Description |
| --- | --- | --- |
| Label | String | Button text |
| Style | Enum | Aurora, Chrome, Neon, Glass, Glow Core |
| Tone | Enum | Primary or Secondary |
| Ghost | Boolean | Removes the fill and shadow on supported presets |
| Font / Font Size / Font Color | Font, Number, Color | Text styling |
| Uppercase | Boolean | Uppercases the label |
| Padding X / Padding Y | Number | Inner spacing |
| Custom BG / BG Color | Boolean, Color | Override the preset background |
| Custom Shadow | Boolean | Enables the shadow controls below |
| Shadow Color / Blur / Offset Y / Spread | Color, Number | Custom shadow values |

## Follow / Connect

- X (Twitter): [@just_minal](https://x.com/just_minal) and [@justmehul](https://x.com/justmehul)
- Store: [justminal.getly.page](https://justminal.getly.page)

## License

MIT © 2026 Mehul Chauhan. See [LICENSE](LICENSE).
