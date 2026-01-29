import { FeatureFlagClient } from "../src/domain/sdks/feature-flag-client";

//POC BEM BASICA MANO, GERADO POR IA MESMO MAS O CONTEUDO O PAI ABSORVEU.
const client = new FeatureFlagClient({
  serverUrl: "http://localhost:9010",
  refreshInterval: 10_000,
});

setTimeout(() => {
  const newCheckoutEnabled = client.isEnabled("new-checkout", false);
  console.log("[flags] new-checkout enabled:", newCheckoutEnabled);

  if (newCheckoutEnabled) {
    console.log("[app] Rendering NEW checkout experience");
  } else {
    console.log("[app] Rendering OLD checkout experience");
  }

  const rawItemsPerPage = client.getValue("items-per-page", 10);
  console.log("[flags] items-per-page value (raw):", rawItemsPerPage);

  const itemsPerPage = Number(rawItemsPerPage) || 10;
  console.log("[app] Using items-per-page:", itemsPerPage);
}, 2000);

setInterval(() => {
  const darkMode = client.isEnabled("dark-mode", false);
  console.log("[poll] dark-mode enabled:", darkMode);
}, 15_000);
