# @mapconductor/js-for-mapbox

The framework-independent half of the MapConductor Mapbox provider:
controller, overlay renderers and layers, designs, view state and
zoom/altitude conversion. UI bindings add only a map view on top:
`@mapconductor/vue-for-mapbox` today, `react-for-mapbox` later
(see `../VUE_PORT.md`).

Moved out of react-for-mapbox without behaviour changes. Until react-for-mapbox
is switched over, the same code exists in both places: fix bugs in both.

Apps do not install this directly; it comes with the binding package.
`./state` is the native-safe entry (view state and designs, no `mapbox-gl`).

```shell
npm run build   # tsup + style.css (mapbox-gl's)
npm test        # node:test cases, no DOM or WebGL needed
```
