// App.js
import Geolocation from "./components/Geolocation";
import Social from "./components/Social";
import Ecommerce from "./components/Ecommerce";
import Database from "./components/Database";
import SMS from "./components/SMS";
import Streaming from "./components/Streaming";

export default function App() {
  return (
    <div>
      <h1>Dashboard Mashup</h1>

      <Geolocation />
      <Social />
      <Ecommerce />
      <Database />
      <SMS />
      <Streaming />
    </div>
  );
}