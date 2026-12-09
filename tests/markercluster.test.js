import { JSDOM } from "jsdom";
import { afterEach, expect, it, vi } from "vitest";

let dom;

afterEach(() => {
  vi.unstubAllGlobals();
  dom.window.close();
});

it("exports a Leaflet marker cluster group", async () => {
  dom = new JSDOM("<!doctype html>");
  vi.stubGlobal("window", dom.window);
  vi.stubGlobal("document", dom.window.document);
  vi.stubGlobal("Element", dom.window.Element);
  vi.stubGlobal("SVGElement", dom.window.SVGElement);

  const leaflet = await import("leaflet");
  const { MarkerClusterGroup } = await import("leaflet.markercluster");

  expect(new MarkerClusterGroup()).toBeInstanceOf(leaflet.default.LayerGroup);
});
