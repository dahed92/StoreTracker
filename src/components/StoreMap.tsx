import MapView, { Marker } from "react-native-maps";
import type { Store } from "@/features/stores/types";

interface StoreMapProps {
  store: Store;
  height: number;
}

export function StoreMap({ store, height }: StoreMapProps) {
  return (
    <MapView
      key={store.id}
      style={{ height, width: "100%" }}
      initialRegion={{
        latitude: store.latitude,
        longitude: store.longitude,
        latitudeDelta: 0.04,
        longitudeDelta: 0.04,
      }}
      accessibilityLabel={`Carte de ${store.name}`}
    >
      <Marker
        coordinate={{ latitude: store.latitude, longitude: store.longitude }}
        title={store.name}
        description={`${store.address}, ${store.city}`}
      />
    </MapView>
  );
}
