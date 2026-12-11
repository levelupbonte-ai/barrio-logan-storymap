import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Layers,
  MapPin,
  RotateCcw,
  Navigation,
  ExternalLink,
  Check,
} from 'lucide-react';
import { MAP_CONFIG, MAP_ZONES, SPATIAL_FEATURES } from '../data/storyData';

const BASEMAPS = {
  editorial: {
    label: 'Editorial Light (OSM)',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  osm: {
    label: 'OpenStreetMap Standard',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
};

export default function InteractiveMapSection({
  selectedPinId,
  onSelectPin,
  onJumpToCue,
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});
  const zoneLayersRef = useRef({});
  const tileLayerRef = useRef(null);

  const [basemap, setBasemap] = useState('editorial');
  const [visibleZones, setVisibleZones] = useState({
    'residential-core': true,
    'industrial-zone': true,
    'highway-barrier': true,
  });

  const activeFeature =
    SPATIAL_FEATURES.find((f) => f.id === selectedPinId) || SPATIAL_FEATURES[0];

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: MAP_CONFIG.center,
      zoom: MAP_CONFIG.zoom,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    tileLayerRef.current = L.tileLayer(BASEMAPS.editorial.url, {
      attribution: BASEMAPS.editorial.attribution,
      maxZoom: 19,
    }).addTo(map);

    // Add Zone Overlays
    MAP_ZONES.forEach((zone) => {
      const layerGroup = L.layerGroup();

      if (zone.type === 'polygon') {
        const poly = L.polygon(zone.coordinates, {
          color: zone.color,
          weight: 2,
          dashArray: zone.id === 'industrial-zone' ? '6 4' : undefined,
          fillColor: zone.color,
          fillOpacity: zone.fillOpacity,
        });
        poly.bindPopup(
          `<div style="max-width:230px;padding:4px 2px;">
            <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:${zone.color};margin-bottom:3px;">Spatial Overlay</div>
            <div style="font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:14px;color:#2B2420;margin-bottom:4px;">${zone.name}</div>
            <div style="font-size:12px;line-height:1.45;color:#433A34;">${zone.description}</div>
          </div>`
        );
        layerGroup.addLayer(poly);
      } else if (zone.type === 'corridor') {
        zone.lines.forEach((lineCoords) => {
          const outer = L.polyline(lineCoords, {
            color: zone.color,
            weight: 10,
            opacity: 0.28,
            lineCap: 'round',
          });
          const inner = L.polyline(lineCoords, {
            color: zone.color,
            weight: 3.5,
            opacity: 0.9,
            dashArray: '8 6',
            lineCap: 'round',
          });
          inner.bindPopup(
            `<div style="max-width:230px;padding:4px 2px;">
              <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:${zone.color};margin-bottom:3px;">Infrastructure Barrier</div>
              <div style="font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:14px;color:#2B2420;margin-bottom:4px;">${zone.name}</div>
              <div style="font-size:12px;line-height:1.45;color:#433A34;">${zone.description}</div>
            </div>`
          );
          layerGroup.addLayer(outer);
          layerGroup.addLayer(inner);
        });
      }

      layerGroup.addTo(map);
      zoneLayersRef.current[zone.id] = layerGroup;
    });

    // Add Custom Numbered Markers
    SPATIAL_FEATURES.forEach((feature) => {
      const icon = L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div data-pin-id="${feature.id}" style="
            width: 34px;
            height: 34px;
            border-radius: 9999px;
            background: ${feature.accentColor};
            color: #FAF7F2;
            border: 2.5px solid #FAF7F2;
            box-shadow: 0 4px 12px rgba(43,36,32,0.34);
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'JetBrains Mono', monospace;
            font-size: 12px;
            font-weight: 700;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          ">${feature.number}</div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -18],
      });

      const marker = L.marker(feature.coords, { icon }).addTo(map);
      marker.bindPopup(
        `<div style="max-width:255px;padding:4px 2px;">
          <div style="font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:${feature.accentColor};margin-bottom:3px;">
            ${feature.number} · ${feature.category}
          </div>
          <div style="font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:15px;color:#2B2420;line-height:1.25;margin-bottom:5px;">
            ${feature.name}
          </div>
          <div style="font-size:11px;color:#5E524B;margin-bottom:6px;">${feature.address}</div>
          <div style="font-size:12px;line-height:1.45;color:#2B2420;">${feature.summary}</div>
        </div>`,
        { maxWidth: 280 }
      );

      marker.on('click', () => {
        onSelectPin(feature.id);
      });

      markersRef.current[feature.id] = marker;
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
      zoneLayersRef.current = {};
    };
  }, []);

  // Basemap styling is toggled via CSS class (.map-editorial-light)
  // so the live OpenStreetMap tile layer stays mounted with zero flicker.

  // Toggle spatial zone overlays
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    MAP_ZONES.forEach((zone) => {
      const layer = zoneLayersRef.current[zone.id];
      if (!layer) return;
      if (visibleZones[zone.id]) {
        if (!map.hasLayer(layer)) layer.addTo(map);
      } else {
        if (map.hasLayer(layer)) map.removeLayer(layer);
      }
    });
  }, [visibleZones]);

  // Sync map view & active marker highlight when selectedPinId changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedPinId) return;

    const feature = SPATIAL_FEATURES.find((f) => f.id === selectedPinId);
    const marker = markersRef.current[selectedPinId];
    if (feature && marker) {
      map.flyTo(feature.coords, 16, { duration: 0.75 });
      marker.openPopup();
    }

    // Update active marker visual scale
    SPATIAL_FEATURES.forEach((f) => {
      const el = document.querySelector(`[data-pin-id="${f.id}"]`);
      if (el) {
        if (f.id === selectedPinId) {
          el.style.transform = 'scale(1.24)';
          el.style.boxShadow = '0 0 0 4px rgba(217,130,43,0.45), 0 8px 18px rgba(43,36,32,0.4)';
        } else {
          el.style.transform = 'scale(1)';
          el.style.boxShadow = '0 4px 12px rgba(43,36,32,0.34)';
        }
      }
    });
  }, [selectedPinId]);

  const handleResetView = () => {
    const map = mapRef.current;
    if (!map) return;
    map.closePopup();
    map.flyTo(MAP_CONFIG.center, MAP_CONFIG.zoom, { duration: 0.7 });
  };

  const toggleZone = (zoneId) => {
    setVisibleZones((prev) => ({ ...prev, [zoneId]: !prev[zoneId] }));
  };

  return (
    <section
      id="map-section"
      className="border-b border-[#2B2420]/12 bg-[#F4EFE6] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="font-mono-carto text-xs font-semibold tracking-widest text-[#8C2D19] uppercase">
              Week 8 · Spatial Cartography &amp; Zoning Analysis
            </div>
            <h2 className="mt-2 font-serif-editorial text-2xl font-semibold text-[#2B2420] sm:text-3xl">
              Interactive Sense of Place &amp; Land-Use Map
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5E524B] sm:text-base">
              Click any numbered pin on the map or select a site in the field panel to inspect
              how cultural landmarks, freeway infrastructure, and industrial shipyards collide within
              just a few city blocks.
            </p>
          </div>

          {/* Basemap & Reset Controls */}
          <div className="no-print flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-full border border-[#2B2420]/15 bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setBasemap('editorial')}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  basemap === 'editorial'
                    ? 'bg-[#2B2420] text-[#FAF7F2]'
                    : 'text-[#5E524B] hover:text-[#2B2420]'
                }`}
              >
                Editorial Light
              </button>
              <button
                type="button"
                onClick={() => setBasemap('osm')}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  basemap === 'osm'
                    ? 'bg-[#2B2420] text-[#FAF7F2]'
                    : 'text-[#5E524B] hover:text-[#2B2420]'
                }`}
              >
                OpenStreetMap
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#2B2420]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#2B2420] shadow-xs transition-colors hover:border-[#8C2D19]/40 hover:text-[#8C2D19]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset View
            </button>
          </div>
        </div>

        {/* Main Map + Synced Feature Sidebar */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Interactive Leaflet Map + Overlay Controls */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[#2B2420]/15 bg-white shadow-sm">
              {/* Overlay Toggle Toolbar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#2B2420]/10 bg-[#FAF7F2] px-4 py-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2B2420]">
                  <Layers className="h-4 w-4 text-[#8C2D19]" />
                  <span>Zoning &amp; Barrier Overlays:</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {MAP_ZONES.map((zone) => {
                    const active = visibleZones[zone.id];
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => toggleZone(zone.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-all ${
                          active
                            ? 'border-[#2B2420]/25 bg-white text-[#2B2420] shadow-xs'
                            : 'border-transparent bg-[#2B2420]/5 text-[#5E524B] opacity-70 hover:opacity-100'
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: zone.color }}
                        />
                        <span>{zone.name}</span>
                        {active && <Check className="h-3 w-3 text-[#8C2D19]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Leaflet Map Canvas */}
              <div
                className={`print-map-frame relative z-0 h-[430px] w-full overflow-hidden sm:h-[500px] lg:h-[540px] ${
                  basemap === 'editorial' ? 'map-editorial-light' : ''
                }`}
              >
                <div
                  ref={mapContainerRef}
                  className="h-full w-full"
                  aria-label="Interactive Leaflet map of Barrio Logan, San Diego"
                />
              </div>

              {/* Map Footer Coordinate Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#2B2420]/10 bg-[#FAF7F2] px-4 py-2.5 font-mono-carto text-[11px] text-[#5E524B]">
                <span>Center: 32.6975° N, 117.1435° W · Zoom 15</span>
                <span>Click overlays on map for zoning notes</span>
              </div>
            </div>
          </div>

          {/* Right: Synced Spatial Feature Selector & Detail Card */}
          <div className="flex flex-col gap-3.5 lg:col-span-5 xl:col-span-4">
            <div className="space-y-2.5">
              {SPATIAL_FEATURES.map((feature) => {
                const isSelected = feature.id === activeFeature.id;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => onSelectPin(feature.id)}
                    className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-all ${
                      isSelected
                        ? 'border-[#8C2D19] bg-white shadow-sm ring-1 ring-[#8C2D19]/25'
                        : 'border-[#2B2420]/12 bg-white/75 hover:border-[#2B2420]/30 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono-carto text-xs font-bold text-[#FAF7F2]"
                        style={{ backgroundColor: feature.accentColor }}
                      >
                        {feature.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-carto text-[10px] font-semibold tracking-wider text-[#5E524B] uppercase">
                            {feature.category}
                          </span>
                          <span className="font-mono-carto text-[10px] text-[#5E524B]">
                            {feature.coords[0].toFixed(4)}, {feature.coords[1].toFixed(4)}
                          </span>
                        </div>
                        <h3 className="mt-0.5 font-serif-editorial text-base font-semibold text-[#2B2420]">
                          {feature.name}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5E524B]">
                          {feature.summary}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Pin Expanded Field Note Panel */}
            <div className="print-break-inside-avoid flex-1 rounded-2xl border border-[#2B2420]/15 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono-carto text-[11px] font-medium text-[#FAF7F2]"
                  style={{ backgroundColor: activeFeature.accentColor }}
                >
                  <MapPin className="h-3 w-3" />
                  Pin {activeFeature.number} Selected
                </span>
                <span className="font-mono-carto text-[11px] text-[#5E524B]">
                  {activeFeature.address}
                </span>
              </div>

              <h4 className="mt-3 font-serif-editorial text-lg font-semibold text-[#2B2420]">
                {activeFeature.name}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#433A34]">
                {activeFeature.fieldDetail}
              </p>

              <div className="no-print mt-4 flex flex-wrap items-center gap-2 border-t border-[#2B2420]/10 pt-3">
                <button
                  type="button"
                  onClick={() => onSelectPin(activeFeature.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#2B2420] ring-1 ring-[#2B2420]/15 transition-colors hover:text-[#8C2D19]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#8C2D19]" />
                  Center Pin on Map
                </button>
                {activeFeature.linkedCueId && (
                  <button
                    type="button"
                    onClick={() => onJumpToCue(activeFeature.linkedCueId)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#8C2D19]/10 px-3 py-1.5 text-xs font-semibold text-[#8C2D19] transition-colors hover:bg-[#8C2D19] hover:text-[#FAF7F2]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Inspect Field Photo Cue
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
