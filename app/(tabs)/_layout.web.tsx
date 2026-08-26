import { Slot } from "expo-router";

/** Web uses a focused public landing experience; iOS and Android retain the native tab layout. */
export default function PublicWebsiteLayout() {
  return <Slot />;
}
