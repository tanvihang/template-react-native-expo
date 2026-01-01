import { Stack } from "expo-router";
import { M43x2RouteParams } from "../../../../navigation/routes";

export default function GearLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" />
      <Stack.Screen name="gearWiki" />
      <Stack.Screen
        name="[itemWiki]"
        options={({ route }) => ({
          title: (route.params as M43x2RouteParams['gearItemWiki'])?.itemWiki || "Items",

        })}
      />
      <Stack.Screen
        name="detail/[id]"
        options={({ route }) => ({
          presentation: "modal",
          title: (route.params as M43x2RouteParams['gearDetail'])?.id || "Detail",
        })}
      />
    </Stack>
  );
}
