import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MapPin, Globe2, Layers, ZoomIn, ZoomOut, Maximize2, X } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, staggerItem } from '../../utils/motion';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

// Centralized location data with geographic coordinate maps
const mapCities = [
  {
    name: 'Delhi',
    center: [77.2090, 28.6139] as [number, number],
    zoom: 11.8,
    pitch: 50,
    bearing: -12,
    status: 'SALES & SERVICE',
    services: ['Generator Sales', 'Rental Support', 'Repair & Servicing']
  },
  {
    name: 'Noida',
    center: [77.3910, 28.5355] as [number, number],
    zoom: 12.0,
    pitch: 52,
    bearing: -10,
    status: 'RENTAL & SERVICE',
    services: ['24/7 Rental Fleet', 'CPCB II Installations', 'Emergency Assist']
  },
  {
    name: 'Greater Noida',
    center: [77.5250, 28.4744] as [number, number],
    zoom: 11.8,
    pitch: 48,
    bearing: -5,
    status: 'GENERATOR SUPPORT',
    services: ['Industrial Overhauls', 'AMC Support Plans', 'Spare Valuations']
  },
  {
    name: 'Gurugram',
    center: [77.0266, 28.4595] as [number, number],
    zoom: 12.2,
    pitch: 55,
    bearing: -18,
    status: 'RENTAL & SERVICE',
    services: ['Multi-kVA Rentals', 'Acoustic Soundproofing', 'Helpline Dispatch']
  },
  {
    name: 'Ghaziabad',
    center: [77.4538, 28.6692] as [number, number],
    zoom: 11.8,
    pitch: 45,
    bearing: -12,
    status: 'SERVICE AREA',
    services: ['Radiator Repair', 'Diagnostic Engine Audits', 'Load Testing']
  },
  {
    name: 'Faridabad',
    center: [77.3178, 28.4089] as [number, number],
    zoom: 12.0,
    pitch: 50,
    bearing: -10,
    status: 'SALES & SERVICE',
    services: ['Alternator Rewinding', 'CPCB II Upgrades', 'Fleet Purchases']
  }
];

// Helper to retrieve theme setting
const getIsDark = () => {
  return document.documentElement.classList.contains('dark');
};

export const ServiceAreasSection: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('ALL');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  
  // Map progress states
  const [, setMapLoaded] = useState<boolean>(false);
  const [styleLoaded, setStyleLoaded] = useState<boolean>(false);
  const [mapLoadError, setMapLoadError] = useState<boolean>(false);

  const [, setFullscreenMapLoaded] = useState<boolean>(false);
  const [fullscreenStyleLoaded, setFullscreenStyleLoaded] = useState<boolean>(false);

  // Progressive GeoJSON boundaries states
  const [geoJsonData, setGeoJsonData] = useState<any>(null);
  const [geoJsonError, setGeoJsonError] = useState<boolean>(false);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const fullscreenMapContainerRef = useRef<HTMLDivElement>(null);
  
  const mapRef = useRef<maplibregl.Map | null>(null);
  const fullscreenMapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const fullscreenMarkersRef = useRef<maplibregl.Marker[]>([]);
  
  const glowFrameRef = useRef<number | null>(null);

  const activeCityData = mapCities.find(c => c.name === selectedCity) || mapCities[0];

  // Async load GeoJSON file once on mount
  useEffect(() => {
    fetch('/data/ncr-service-regions.geojson')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load geographic boundaries');
        return res.json();
      })
      .then(data => {
        setGeoJsonData(data);
      })
      .catch(err => {
        console.warn('NCR boundaries GeoJSON temporarily unavailable:', err);
        setGeoJsonError(true);
      });
  }, []);

  // Map user city selection to GeoJSON feature name properties
  const getHighlightedRegion = useCallback((cityName: string) => {
    if (cityName === 'Noida' || cityName === 'Greater Noida') {
      return 'Gautam Buddha Nagar';
    }
    return cityName;
  }, []);

  // Setup markers and layers wrapped in useCallback
  const setupMapLayers = useCallback((mapInstance: maplibregl.Map, isFullscreenMap: boolean) => {
    const isDark = getIsDark();
    const targetSelectedRegion = getHighlightedRegion(selectedCity);

    // 1. Render city markers immediately (no GeoJSON required)
    const activeRef = isFullscreenMap ? fullscreenMarkersRef : markersRef;
    activeRef.current.forEach(m => m.remove());
    activeRef.current = [];

    mapCities.forEach(city => {
      const isSelected = city.name === selectedCity;

      // Create Custom DOM marker element representing a location board: [● CITY]
      const markerEl = document.createElement('div');
      markerEl.className = 'custom-map-marker';
      
      markerEl.innerHTML = `
        <div class="marker-container ${isSelected ? 'marker-active' : ''}">
          <div class="marker-board">
            <span class="marker-dot">●</span>
            <span class="marker-name">${city.name}</span>
          </div>
          <div class="marker-pulse"></div>
        </div>
      `;

      markerEl.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelectedCity(city.name);
      });

      const marker = new maplibregl.Marker({ element: markerEl })
        .setLngLat(city.center)
        .addTo(mapInstance);

      activeRef.current.push(marker);
    });

    // 2. Safe implementation of 3D fill extrusion buildings
    try {
      const style = mapInstance.getStyle();
      const sourceId = 'openmaptiles';
      const hasOpenMapTilesSource = style && style.sources && style.sources[sourceId];

      if (hasOpenMapTilesSource && !mapInstance.getLayer('add-3d-buildings')) {
        const labelLayerId = style.layers?.find(
          (layer) => layer.type === 'symbol' && layer.layout?.['text-field']
        )?.id;

        mapInstance.addLayer(
          {
            id: 'add-3d-buildings',
            source: sourceId,
            'source-layer': 'building',
            filter: ['==', 'extrude', 'true'],
            type: 'fill-extrusion',
            minzoom: 14.5,
            paint: {
              'fill-extrusion-color': isDark ? '#1f1f23' : '#e4e4e7',
              'fill-extrusion-height': [
                'interpolate',
                ['linear'],
                ['zoom'],
                14.5,
                0,
                15.0,
                ['coalesce', ['get', 'render_height'], ['get', 'height'], 0]
              ],
              'fill-extrusion-base': [
                'interpolate',
                ['linear'],
                ['zoom'],
                14.5,
                0,
                15.0,
                ['coalesce', ['get', 'render_min_height'], ['get', 'min_height'], 0]
              ],
              'fill-extrusion-opacity': 0.8
            }
          },
          labelLayerId
        );
      }
    } catch (err) {
      console.warn('3D extrusion layer not supported on this style or source:', err);
    }

    // 3. Render geographic administrative boundaries only after GeoJSON loads (Progressive loading)
    if (!geoJsonData) return;

    try {
      if (!mapInstance.getSource('service-regions')) {
        mapInstance.addSource('service-regions', {
          type: 'geojson',
          data: geoJsonData
        });
      }

      if (!mapInstance.getLayer('coverage-fill')) {
        mapInstance.addLayer({
          id: 'coverage-fill',
          type: 'fill',
          source: 'service-regions',
          paint: {
            'fill-color': '#f59e0b',
            'fill-opacity': [
              'case',
              ['==', ['get', 'name'], targetSelectedRegion], 0.08,
              ['==', ['get', 'name'], hoveredRegion || ''], 0.05,
              ['==', selectedCity, 'ALL'], 0.05,
              0.02
            ]
          }
        });

        mapInstance.on('mousemove', 'coverage-fill', (e) => {
          if (e.features && e.features.length > 0) {
            const name = e.features[0].properties?.name;
            if (name) setHoveredRegion(name);
          }
        });

        mapInstance.on('mouseleave', 'coverage-fill', () => {
          setHoveredRegion(null);
        });

        mapInstance.on('click', 'coverage-fill', (e) => {
          if (e.features && e.features.length > 0) {
            const name = e.features[0].properties?.name;
            if (name) {
              if (name === 'Gautam Buddha Nagar') {
                setSelectedCity('Noida');
              } else {
                setSelectedCity(name);
              }
            }
          }
        });
      }

      if (!mapInstance.getLayer('coverage-outline')) {
        mapInstance.addLayer({
          id: 'coverage-outline',
          type: 'line',
          source: 'service-regions',
          paint: {
            'line-color': '#f59e0b',
            'line-width': [
              'case',
              ['==', ['get', 'name'], targetSelectedRegion], 3.5,
              ['==', ['get', 'name'], hoveredRegion || ''], 2.5,
              ['==', selectedCity, 'ALL'], 1.8,
              1.2
            ],
            'line-opacity': [
              'case',
              ['==', ['get', 'name'], targetSelectedRegion], 0.85,
              ['==', ['get', 'name'], hoveredRegion || ''], 0.6,
              ['==', selectedCity, 'ALL'], 0.45,
              0.15
            ]
          }
        });
      }
    } catch (err) {
      console.warn('Failed to load geographic boundary layers:', err);
    }
  }, [selectedCity, hoveredRegion, geoJsonData, getHighlightedRegion]);

  // 1. Initialize inline map instance ONCE on mount
  useEffect(() => {
    if (!mapContainerRef.current) return;

    const isDark = getIsDark();
    let map: maplibregl.Map | null = null;

    // Timeout fallback handler
    const loadTimeout = setTimeout(() => {
      if (!mapRef.current || !mapRef.current.isStyleLoaded()) {
        console.warn('Map style loading timed out.');
        setMapLoadError(true);
      }
    }, 8000);

    try {
      map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: isDark ? 'https://tiles.openfreemap.org/styles/dark' : 'https://tiles.openfreemap.org/styles/positron',
        center: [77.2090, 28.6139], // Delhi NCR initial center coordinates
        zoom: 8.8,
        pitch: 48,
        bearing: -10
      });

      mapRef.current = map;

      map.on('load', () => {
        setMapLoaded(true);
      });

      map.on('style.load', () => {
        clearTimeout(loadTimeout);
        setStyleLoaded(true);
        
        // Initial bounds fitting
        if (map) {
          const bounds = new maplibregl.LngLatBounds();
          mapCities.forEach(c => bounds.extend(c.center));
          map.fitBounds(bounds, {
            padding: { top: 60, bottom: 60, left: 60, right: 60 },
            duration: 1200,
            essential: true,
            maxZoom: 9.8
          });
        }
      });

      map.on('error', (e) => {
        console.error('MapLibre GL JS Error:', e);
        setMapLoadError(true);
        clearTimeout(loadTimeout);
      });

    } catch (err) {
      console.error('Failed to initialize MapLibre map:', err);
      setMapLoadError(true);
      clearTimeout(loadTimeout);
    }

    return () => {
      clearTimeout(loadTimeout);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      setMapLoaded(false);
      setStyleLoaded(false);
    };
  }, []);

  // 2. Initialize fullscreen map instance modal
  useEffect(() => {
    if (!isFullscreen || !fullscreenMapContainerRef.current) return;

    const isDark = getIsDark();
    let map: maplibregl.Map | null = null;

    try {
      map = new maplibregl.Map({
        container: fullscreenMapContainerRef.current,
        style: isDark ? 'https://tiles.openfreemap.org/styles/dark' : 'https://tiles.openfreemap.org/styles/positron',
        center: activeCityData.center,
        zoom: activeCityData.zoom,
        pitch: activeCityData.pitch,
        bearing: activeCityData.bearing
      });

      fullscreenMapRef.current = map;

      map.on('load', () => {
        setFullscreenMapLoaded(true);
      });

      map.on('style.load', () => {
        setFullscreenStyleLoaded(true);
      });
    } catch (err) {
      console.error('Failed to initialize fullscreen map:', err);
    }

    return () => {
      setFullscreenMapLoaded(false);
      setFullscreenStyleLoaded(false);
      if (fullscreenMapRef.current) {
        fullscreenMapRef.current.remove();
        fullscreenMapRef.current = null;
      }
    };
  }, [isFullscreen, activeCityData.center, activeCityData.zoom, activeCityData.pitch, activeCityData.bearing]);

  // Watch document class changes to swap styles on the existing map instance without recreating it
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const isDark = getIsDark();
      const newStyle = isDark ? 'https://tiles.openfreemap.org/styles/dark' : 'https://tiles.openfreemap.org/styles/positron';
      
      if (mapRef.current) {
        setStyleLoaded(false);
        mapRef.current.setStyle(newStyle);
      }
      if (fullscreenMapRef.current) {
        setFullscreenStyleLoaded(false);
        fullscreenMapRef.current.setStyle(newStyle);
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  // Update inline map layers & markers when selection, style, or geoJsonData changes
  useEffect(() => {
    const map = mapRef.current;
    if (map && styleLoaded) {
      setupMapLayers(map, false);
    }
  }, [styleLoaded, selectedCity, hoveredRegion, geoJsonData, setupMapLayers]);

  // Update fullscreen map layers & markers when selection, style, or geoJsonData changes
  useEffect(() => {
    const map = fullscreenMapRef.current;
    if (map && fullscreenStyleLoaded) {
      setupMapLayers(map, true);
    }
  }, [fullscreenStyleLoaded, selectedCity, hoveredRegion, geoJsonData, setupMapLayers]);

  // Camera animations (flyTo/fitBounds) when selectedCity changes
  useEffect(() => {
    const applyCamera = (mapInst: maplibregl.Map | null, isStyleReady: boolean) => {
      if (!mapInst || !isStyleReady) return;

      if (selectedCity === 'ALL') {
        const bounds = new maplibregl.LngLatBounds();
        mapCities.forEach(c => bounds.extend(c.center));
        mapInst.fitBounds(bounds, {
          padding: { top: 60, bottom: 60, left: 60, right: 60 },
          duration: 1800,
          essential: true,
          maxZoom: 10
        });
      } else {
        const city = mapCities.find(c => c.name === selectedCity);
        if (city) {
          mapInst.flyTo({
            center: city.center,
            zoom: city.zoom,
            pitch: city.pitch,
            bearing: city.bearing,
            essential: true,
            duration: 1800
          });
        }
      }
    };

    applyCamera(mapRef.current, styleLoaded);
    applyCamera(fullscreenMapRef.current, fullscreenStyleLoaded);
  }, [selectedCity, styleLoaded, fullscreenStyleLoaded]);

  // Loop to animate the coverage boundary outline opacity glow
  useEffect(() => {
    let opacityVal = 0.35;
    let goingUp = true;

    const animateGlow = () => {
      opacityVal += goingUp ? 0.003 : -0.003;
      if (opacityVal >= 0.55) goingUp = false;
      if (opacityVal <= 0.2) goingUp = true;

      const setGlow = (mapInst: maplibregl.Map | null, isStyleReady: boolean) => {
        if (mapInst && isStyleReady && mapInst.getLayer('coverage-outline')) {
          mapInst.setPaintProperty('coverage-outline', 'line-opacity', [
            'case',
            ['==', ['get', 'name'], getHighlightedRegion(selectedCity)], 0.85,
            ['==', ['get', 'name'], hoveredRegion || ''], 0.6,
            ['==', selectedCity, 'ALL'], opacityVal,
            0.15
          ]);
        }
      };

      setGlow(mapRef.current, styleLoaded);
      setGlow(fullscreenMapRef.current, fullscreenStyleLoaded);

      glowFrameRef.current = requestAnimationFrame(animateGlow);
    };

    glowFrameRef.current = requestAnimationFrame(animateGlow);

    return () => {
      if (glowFrameRef.current) {
        cancelAnimationFrame(glowFrameRef.current);
      }
    };
  }, [selectedCity, hoveredRegion, styleLoaded, fullscreenStyleLoaded, getHighlightedRegion]);

  // Zoom controls
  const handleZoom = (zoomIn: boolean) => {
    const activeMap = isFullscreen ? fullscreenMapRef.current : mapRef.current;
    if (!activeMap) return;
    activeMap[zoomIn ? 'zoomIn' : 'zoomOut']();
  };

  const handleReset = () => {
    setSelectedCity('ALL');
    const activeMap = isFullscreen ? fullscreenMapRef.current : mapRef.current;
    if (!activeMap) return;
    const bounds = new maplibregl.LngLatBounds();
    mapCities.forEach(c => bounds.extend(c.center));
    activeMap.fitBounds(bounds, {
      padding: { top: 60, bottom: 60, left: 60, right: 60 },
      duration: 1800,
      essential: true,
      maxZoom: 9.8
    });
  };

  // Prevent scroll when fullscreen explore mode is active
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  // Handle manual retry on style reload error
  const handleRetry = () => {
    setMapLoadError(false);
    window.location.reload();
  };

  return (
    <section 
      id="service-areas" 
      className="w-full py-12 lg:py-16 xl:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 relative overflow-hidden bg-brand-bg transition-colors duration-300"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Expanded Container Width to 1440px */}
      <div className="max-w-[1440px] mx-auto">
        <SectionHeading
          eyebrow="POWER NETWORK"
          title="Power Support Across Delhi NCR"
          highlightWords={['Delhi', 'NCR']}
          subtitle="From industrial zones to commercial sites, explore the key regions where YES INDIA ENTERPRISES provides generator sales, rental, servicing and power-support assistance."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-10">
          
          {/* Left Column: Interactive Location Selectors */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-4">
            <div className="space-y-1.5">
              <h3 className="text-lg font-heading font-black text-brand-text uppercase tracking-wider">
                OUR SERVICE REACH
              </h3>
              <p className="text-sm text-brand-muted font-sans leading-relaxed">
                Select a region to explore our service reach across Delhi NCR’s major commercial and industrial areas.
              </p>
            </div>

            {/* Selection chips container */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer(0.04)}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3 pt-3"
            >
              {/* "ALL DELHI NCR" Selector */}
              <motion.button
                variants={staggerItem(10)}
                onClick={() => setSelectedCity('ALL')}
                onFocus={() => setSelectedCity('ALL')}
                className={`text-left p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer ${
                  selectedCity === 'ALL'
                    ? 'bg-brand-card border-amber-500/60 shadow-lg shadow-amber-500/5 lg:translate-x-1.5'
                    : 'bg-brand-card/65 border-brand-border text-brand-muted hover:border-brand-border-hover'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Globe2 className={`w-4 h-4 shrink-0 transition-colors ${selectedCity === 'ALL' ? 'text-amber-500' : 'text-brand-muted'}`} />
                  <span className="text-sm font-sans font-bold text-brand-text uppercase tracking-wide">
                    ALL DELHI NCR
                  </span>
                </div>
                
                <span className={`text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border transition-colors shrink-0 ${
                  selectedCity === 'ALL'
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                    : 'bg-brand-bg border-brand-border text-brand-muted/70'
                }`}>
                  SERVICE NETWORK
                </span>
              </motion.button>

              {mapCities.map((city, idx) => {
                const isSelected = selectedCity === city.name;
                
                return (
                  <motion.button
                    key={idx}
                    variants={staggerItem(10)}
                    onClick={() => setSelectedCity(city.name)}
                    onFocus={() => setSelectedCity(city.name)}
                    className={`text-left p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer ${
                      isSelected
                        ? 'bg-brand-card border-amber-500/60 shadow-lg shadow-amber-500/5 lg:translate-x-1.5'
                        : 'bg-brand-card/65 border-brand-border text-brand-muted hover:border-brand-border-hover'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin className={`w-4 h-4 shrink-0 transition-colors ${isSelected ? 'text-amber-500' : 'text-brand-muted'}`} />
                      <span className="text-sm font-sans font-bold text-brand-text uppercase tracking-wide">
                        {city.name}
                      </span>
                    </div>
                    
                    {/* Neutral service labels */}
                    <span className={`text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border transition-colors shrink-0 ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                        : 'bg-brand-bg border-brand-border text-brand-muted/70'
                    }`}>
                      {city.status}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: 3D Mapping Canvas */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            
            {!mapLoadError ? (
              <div className="relative overflow-hidden bg-brand-card border border-brand-border rounded-2xl flex flex-col h-full min-h-[520px] lg:min-h-[600px] shadow-2xl transition-all duration-300 group">
                
                {/* 3D MapLibre map container */}
                <div ref={mapContainerRef} className="absolute inset-0 w-full h-full z-0 bg-zinc-950" />

                {/* Subtle loading spinner overlay (Non-blocking once style loads) */}
                {!styleLoaded && (
                  <div className="absolute inset-0 z-20 bg-zinc-950 flex flex-col items-center justify-center space-y-3">
                    <div className="w-8 h-8 border-2 border-amber-500/25 border-t-amber-500 rounded-full animate-spin" />
                    <span className="text-[10px] font-mono tracking-widest text-brand-muted uppercase">
                      Loading Delhi NCR map...
                    </span>
                  </div>
                )}

                {/* Optional GeoJSON loading warning alert overlay */}
                {geoJsonError && (
                  <div className="absolute top-4 left-4 z-10 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-1.5 backdrop-blur-sm pointer-events-none select-none">
                    <span className="text-[9px] font-mono text-red-400 uppercase tracking-wider">
                      Service boundaries temporarily unavailable
                    </span>
                  </div>
                )}

                {/* Map Control Buttons overlay */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                  {/* Zoom In */}
                  <button 
                    onClick={() => handleZoom(true)}
                    className="w-9 h-9 bg-brand-card border border-brand-border rounded-lg text-brand-text flex items-center justify-center hover:bg-brand-card-hover hover:border-amber-500/30 transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                    aria-label="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4 text-amber-500" />
                  </button>
                  {/* Zoom Out */}
                  <button 
                    onClick={() => handleZoom(false)}
                    className="w-9 h-9 bg-brand-card border border-brand-border rounded-lg text-brand-text flex items-center justify-center hover:bg-brand-card-hover hover:border-amber-500/30 transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                    aria-label="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4 text-amber-500" />
                  </button>
                  {/* Reset/Recenter view */}
                  <button 
                    onClick={handleReset}
                    className="w-9 h-9 bg-brand-card border border-brand-border rounded-lg text-brand-text flex items-center justify-center hover:bg-brand-card-hover hover:border-amber-500/30 transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer text-xs font-mono font-bold"
                    aria-label="Reset Map Orientation"
                  >
                    Reset
                  </button>
                  {/* Fullscreen Explore modal trigger */}
                  <button 
                    onClick={() => setIsFullscreen(true)}
                    className="w-9 h-9 bg-brand-card border border-brand-border rounded-lg text-brand-text flex items-center justify-center hover:bg-brand-card-hover hover:border-amber-500/30 transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                    aria-label="Fullscreen Map View"
                  >
                    <Maximize2 className="w-4 h-4 text-amber-500" />
                  </button>
                </div>

                {/* Floating active selection details overlay (Single compact and responsive info board) */}
                <div className="absolute bottom-4 left-4 right-4 z-10 bg-brand-card/95 border border-brand-border rounded-xl p-4 shadow-2xl backdrop-blur-md">
                  <AnimatePresence mode="wait">
                    {selectedCity === 'ALL' ? (
                      <motion.div 
                        key="all-ncr"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Globe2 className="w-3.5 h-3.5 text-amber-500" />
                            <span className="text-[10px] font-mono text-brand-muted uppercase leading-none block">
                              YES INDIA NCR SERVICE AREAS
                            </span>
                          </div>
                          <h4 className="text-sm font-sans font-bold text-brand-text uppercase leading-none">
                            6 KEY SERVICE REGIONS
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5 max-w-xl">
                          {mapCities.map((c, cIdx) => (
                            <span 
                              key={cIdx}
                              className="text-[9px] font-sans font-semibold px-2 py-0.5 rounded bg-brand-bg border border-brand-border text-brand-text hover:text-amber-500 hover:border-amber-500/40 transition-colors"
                            >
                              {c.name}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key={selectedCity}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Layers className="w-3.5 h-3.5 text-amber-500" />
                            <span className="text-[10px] font-mono text-brand-muted uppercase leading-none block">
                              {selectedCity === 'Noida' || selectedCity === 'Greater Noida' ? 'GAUTAM BUDDHA NAGAR' : `${selectedCity.toUpperCase()} DISTRICT`}
                            </span>
                          </div>
                          <h4 className="text-sm font-sans font-bold text-brand-text uppercase leading-none">
                            {selectedCity.toUpperCase()} SERVICE AREA
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5 max-w-xl">
                          {activeCityData.services.map((srv, sIdx) => (
                            <span 
                              key={sIdx}
                              className="text-[9px] font-sans font-medium px-2 py-0.5 rounded bg-brand-bg border border-brand-border text-brand-text"
                            >
                              {srv}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            ) : (
              /* Setup fallback retry panel if tile loading fails */
              <div className="relative overflow-hidden bg-brand-card border border-brand-border rounded-2xl p-8 flex flex-col justify-between h-full min-h-[520px] lg:min-h-[600px] shadow-2xl transition-all duration-300 tech-grid">
                <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-red-500" />
                    <span className="text-[10px] font-mono tracking-widest text-brand-muted uppercase font-bold">
                      System Alert // Map Connection Interrupted
                    </span>
                  </div>
                </div>

                <div className="max-w-md mx-auto text-center py-8 space-y-4">
                  <div className="w-14 h-14 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center mx-auto status-pulse-dot">
                    <MapPin className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-lg font-heading font-black text-brand-text uppercase tracking-wider">
                    Map Connection Error
                  </h3>
                  <p className="text-sm text-brand-muted font-sans leading-relaxed">
                    Could not fetch tiles from open-source maps. Please verify your network connection and reload the frame.
                  </p>
                  
                  <Button variant="outline" onClick={handleRetry} className="mt-2">
                    Retry Loading Map
                  </Button>
                </div>

                <div className="border-t border-brand-border pt-4 text-[10px] font-mono text-brand-muted text-center uppercase tracking-widest">
                  YES INDIA ENTERPRISES // Coverage Network Grid
                </div>
              </div>
            )}
            
          </div>

        </div>
      </div>

      {/* EXPLORE FULL MAP DIALOG MODAL */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-zinc-950 flex flex-col w-full h-full"
          >
            {/* Modal Top Header Bar */}
            <div className="bg-zinc-900 border-b border-zinc-800 py-3 px-6 flex items-center justify-between gap-4 z-10 shrink-0">
              <div className="flex items-center gap-3">
                <Globe2 className="w-5 h-5 text-amber-500" />
                <div>
                  <h3 className="text-sm font-heading font-black text-zinc-100 uppercase tracking-widest leading-none">
                    Explore Coverage Grid
                  </h3>
                  <p className="text-[10px] font-mono text-zinc-400 mt-1 uppercase tracking-wide">
                    YES INDIA ENTERPRISES // active region: {selectedCity}
                  </p>
                </div>
              </div>

              {/* Selector links inside fullscreen bar */}
              <div className="hidden md:flex items-center gap-2">
                <button
                  onClick={() => setSelectedCity('ALL')}
                  className={`px-3 py-1.5 rounded text-xs font-heading font-black uppercase tracking-wider border transition-colors cursor-pointer ${
                    selectedCity === 'ALL'
                      ? 'bg-amber-500 border-amber-500 text-zinc-950'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  ALL NCR
                </button>
                {mapCities.map(city => (
                  <button
                    key={city.name}
                    onClick={() => setSelectedCity(city.name)}
                    className={`px-3 py-1.5 rounded text-xs font-heading font-black uppercase tracking-wider border transition-colors cursor-pointer ${
                      selectedCity === city.name
                        ? 'bg-amber-500 border-amber-500 text-zinc-950'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    {city.name}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setIsFullscreen(false)}
                className="w-9 h-9 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Close Fullscreen Map"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Map Frame */}
            <div className="flex-1 w-full relative z-0">
              <div ref={fullscreenMapContainerRef} className="absolute inset-0 w-full h-full bg-zinc-950" />
              
              {/* Subtle loading spinner overlay inside fullscreen map */}
              {!fullscreenStyleLoaded && (
                <div className="absolute inset-0 z-20 bg-zinc-950 flex flex-col items-center justify-center space-y-3">
                  <div className="w-8 h-8 border-2 border-amber-500/25 border-t-amber-500 rounded-full animate-spin" />
                  <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
                    Loading Delhi NCR map...
                  </span>
                </div>
              )}

              {/* Fullscreen Overlay Controls */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                <button 
                  onClick={() => handleZoom(true)}
                  className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-200 flex items-center justify-center hover:bg-zinc-850 hover:border-amber-500/30 transition-all shadow-md cursor-pointer"
                  aria-label="Zoom In"
                >
                  <ZoomIn className="w-5 h-5 text-amber-500" />
                </button>
                <button 
                  onClick={() => handleZoom(false)}
                  className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-200 flex items-center justify-center hover:bg-zinc-850 hover:border-amber-500/30 transition-all shadow-md cursor-pointer"
                  aria-label="Zoom Out"
                >
                  <ZoomOut className="w-5 h-5 text-amber-500" />
                </button>
                <button 
                  onClick={handleReset}
                  className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-200 flex items-center justify-center hover:bg-zinc-850 hover:border-amber-500/30 transition-all shadow-md cursor-pointer text-[10px] font-mono font-bold"
                  aria-label="Reset Map"
                >
                  Reset
                </button>
              </div>

              {/* Bottom active city summary details bar for smaller widths */}
              <div className="absolute bottom-6 left-6 right-6 md:left-8 z-10 select-none bg-zinc-900/95 border border-zinc-800 rounded-xl p-4 shadow-xl backdrop-blur-md">
                <AnimatePresence mode="wait">
                  {selectedCity === 'ALL' ? (
                    <motion.div
                      key="fullscreen-all"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Globe2 className="w-4 h-4 text-amber-500" />
                          <span className="text-[10px] font-mono text-zinc-400 uppercase leading-none block">
                            YES INDIA NCR SERVICE AREAS
                          </span>
                        </div>
                        <h4 className="text-base font-sans font-bold text-zinc-100 uppercase leading-none">
                          6 KEY SERVICE REGIONS
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-1.5 max-w-xl">
                        {mapCities.map((c, cIdx) => (
                          <span 
                            key={cIdx}
                            className="text-[9px] font-sans font-semibold px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-200"
                          >
                            {c.name}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={selectedCity}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Layers className="w-4 h-4 text-amber-500" />
                          <span className="text-[10px] font-mono text-zinc-400 uppercase leading-none block">
                            {selectedCity === 'Noida' || selectedCity === 'Greater Noida' ? 'GAUTAM BUDDHA NAGAR' : `${selectedCity.toUpperCase()} DISTRICT`}
                          </span>
                        </div>
                        <h4 className="text-base font-sans font-bold text-zinc-100 uppercase leading-none mb-3">
                          {selectedCity.toUpperCase()} SERVICE AREA
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-1.5 max-w-xl">
                        {activeCityData.services.map((srv, sIdx) => (
                          <span 
                            key={sIdx}
                            className="text-[9px] font-sans font-medium px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-200"
                          >
                            {srv}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
export default ServiceAreasSection;
