// Native-safe entry point: only the plain-data view state and design types, with no static
// import of `mapbox-gl` (the web-only Mapbox GL JS renderer). The root barrel pulls in
// `MapboxProvider` and with it `mapbox-gl` -- fine for bundlers targeting a browser, but
// Metro/Hermes evaluates that eagerly and `mapbox-gl` needs browser globals (window,
// document) that do not exist in React Native. react-for-mapbox's `./state` (used by
// reactnative-for-mapbox) re-exports from here.
export { MapboxDesign, type MapboxMapDesignType } from './MapboxDesign';
export {
  MapboxViewState,
  type MapboxViewStateInterface,
  type MapboxViewStateParams,
} from './MapboxViewState';
