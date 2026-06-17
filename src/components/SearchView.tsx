import React, { useState, useMemo } from 'react';
import { Search, MapPin, Phone, Mail, Clock, ShieldCheck, Star, Compass, Globe, CheckCircle } from 'lucide-react';
import { LegalAidResource } from '../types';
import { LEGAL_AID_RESOURCES } from '../data';

export default function SearchView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedResourceId, setSelectedResourceId] = useState<string | null>("res-1"); // Default to HQ
  const [hoveredResourceId, setHoveredResourceId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const list = new Set(LEGAL_AID_RESOURCES.map(r => r.category));
    return ['All', ...Array.from(list)];
  }, []);

  // Filter resources
  const filteredResources = useMemo(() => {
    return LEGAL_AID_RESOURCES.filter(res => {
      const matchesSearch = res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        
      const matchesCategory = selectedCategory === 'All' || res.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const activeResource = useMemo(() => {
    return LEGAL_AID_RESOURCES.find(r => r.id === selectedResourceId) || filteredResources[0] || null;
  }, [selectedResourceId, filteredResources]);

  return (
    <div className="space-y-8 animate-fade-in" id="search-view-root">
      {/* Title & subtitle */}
      <section className="space-y-1.5">
        <h2 className="font-sans font-extrabold text-2xl md:text-3.5xl tracking-tight text-slate-900">
          Directory & Tenant Support Map
        </h2>
        <p className="text-slate-500 font-sans text-sm max-w-3xl leading-relaxed">
          Locate pro-bono defense counsels, community organizers, and official clinic centers plotted around Oak St and local municipal districts.
        </p>
      </section>

      {/* Interactive Controls & Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white rounded-2xl p-5 shadow-xs border border-gray-100">
        <div className="w-full md:max-w-md relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text"
            placeholder="Search by name, features, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm font-sans"
          />
        </div>

        {/* Tab categories horizontal pill layout */}
        <div className="flex gap-2 w-full md:w-auto h-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map(cat => {
            const isSel = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-sans transition-all flex-shrink-0 cursor-pointer ${
                  isSel 
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-100' 
                    : 'bg-slate-50 text-slate-600 border border-gray-100 hover:border-slate-300'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map Split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left pane: Results list */}
        <div className="lg:col-span-5 flex flex-col space-y-4 max-h-[640px] overflow-y-auto pr-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
              {filteredResources.length} agencies found
            </span>
            <span className="text-xs font-bold text-blue-600">
              Oak St Neighborhood Radius
            </span>
          </div>

          {filteredResources.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-xs">
              <Compass className="w-12 h-12 text-slate-300 mx-auto mb-4 animate-spin-slow" />
              <p className="font-bold text-slate-800 text-sm">No organizations match filter</p>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Try broadening your terms, using categories, or testing basic tags.</p>
            </div>
          ) : (
            filteredResources.map(res => {
              const isActive = res.id === selectedResourceId;
              const isHovered = res.id === hoveredResourceId;
              return (
                <div
                  key={res.id}
                  id={`resource-card-${res.id}`}
                  onClick={() => setSelectedResourceId(res.id)}
                  onMouseEnter={() => setHoveredResourceId(res.id)}
                  onMouseLeave={() => setHoveredResourceId(null)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer text-left relative ${
                    isActive 
                      ? 'bg-blue-50/70 border-blue-500 shadow-sm' 
                      : isHovered
                        ? 'border-slate-300 bg-slate-50/40'
                        : 'bg-white border-gray-100 shadow-xs'
                  }`}
                >
                  {/* Category badge */}
                  <div className="flex justify-between items-start gap-3 mb-2.5">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-blue-100/70 text-blue-800 uppercase tracking-wider">
                      {res.category}
                    </span>
                    {res.verified && (
                      <span className="flex items-center gap-1 text-[11px] text-green-700 font-bold">
                        <CheckCircle className="w-3.5 h-3.5 text-green-600 flex-shrink-0" /> Verified Partner
                      </span>
                    )}
                  </div>

                  <h3 className="font-sans font-bold text-base text-slate-900 mb-1">
                    {res.name}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 mb-4 font-sans">
                    {res.description}
                  </p>

                  {/* Horizontal tags row */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-slate-100">
                    {res.tags.map((tag, i) => (
                      <span 
                        key={i}
                        className="px-2 py-0.5 bg-slate-100 border border-slate-200/50 rounded-md text-[10px] font-semibold text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right pane: Interactive SVG map + active card overlay details */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Map canvas container */}
          <div className="relative bg-slate-950 rounded-3xl border border-slate-800 p-6 shadow-md h-[420px] overflow-hidden select-none flex flex-col justify-between">
            {/* Ambient map backdrop lines */}
            <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* Streets network lines */}
              <path d="M0,80 L800,80" stroke="white" strokeWidth="3" />
              <path d="M0,240 L800,240" stroke="white" strokeWidth="2.5" />
              <path d="M0,320 L800,320" stroke="white" strokeWidth="1.5" />
              <path d="M120,0 L120,600" stroke="white" strokeWidth="3" />
              <path d="M280,0 L280,600" stroke="white" strokeWidth="2" />
              <path d="M460,0 L460,600" stroke="white" strokeWidth="2.5" />
              <path d="M620,0 L620,600" stroke="white" strokeWidth="1.5" />
            </svg>

            {/* Quick title label */}
            <div className="relative z-10 flex items-center justify-between font-sans">
              <span className="text-[10px] font-extrabold text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Active Plot Mode
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                SF District 5 Map View
              </span>
            </div>

            {/* Plotted Interactive pins */}
            <div className="absolute inset-0 pointer-events-none">
              {filteredResources.map(res => {
                const isSelected = res.id === selectedResourceId;
                const isHovered = res.id === hoveredResourceId;
                return (
                  <button
                    key={res.id}
                    id={`map-pin-${res.id}`}
                    style={{ left: `${res.coordinates.x}%`, top: `${res.coordinates.y}%` }}
                    onMouseEnter={() => setHoveredResourceId(res.id)}
                    onMouseLeave={() => setHoveredResourceId(null)}
                    onClick={() => setSelectedResourceId(res.id)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto group/pin transition-all duration-300 z-20 cursor-pointer"
                  >
                    {/* Ring highlight bubble */}
                    <span className={`absolute -inset-4 rounded-full transition-all duration-300 ${
                      isSelected 
                        ? 'bg-blue-500/25 scale-120 animate-pulse' 
                        : isHovered 
                          ? 'bg-blue-500/10 scale-100'
                          : 'scale-0 group-hover/pin:scale-100 group-hover/pin:bg-slate-500/10'
                    }`}></span>

                    {/* Styled pin dome */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                      isSelected 
                        ? 'bg-blue-600 border-white text-white shadow-md scale-110' 
                        : 'bg-slate-900 border-slate-700 text-blue-400'
                    }`}>
                      <MapPin className="w-4 h-4" />
                    </div>

                    {/* Popover mini tag */}
                    <span className="absolute left-1/2 -translate-x-1/2 bottom-10 bg-slate-900 border border-slate-800 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-xs whitespace-nowrap opacity-0 group-hover/pin:opacity-100 transition-opacity pointer-events-none uppercase tracking-wider">
                      {res.name}
                    </span>
                  </button>
                );
              })}

                {/* Oak St Tenancy Marker */}
                <div 
                  style={{ left: '42%', top: '55%' }} 
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
                >
                  <div className="w-5 h-5 rounded-full bg-red-500/20 border-2 border-red-500 animate-ping absolute"></div>
                  <div className="w-4 h-4 rounded-full bg-red-600 border-2 border-white shadow-xs"></div>
                  <span className="bg-red-950/90 border border-red-800 text-red-200 text-[8px] font-extrabold px-1.5 py-0.5 rounded mt-1 shadow-xs uppercase tracking-wider">
                    My Tenancy Location (Oak St)
                  </span>
                </div>
            </div>

            {/* Neighborhood indicator banner on the map */}
            <div className="relative z-10 bg-slate-900/90 border border-slate-800 p-3 rounded-2xl self-start max-w-xs text-xs">
              <p className="font-sans font-bold text-slate-200">Neighborhood Compass</p>
              <p className="text-[10px] text-slate-500 leading-relaxed mt-0.5">
                Showing locations within 4.0 miles of 422 Oak St. Partner clinics support Spanish/Mandarin.
              </p>
            </div>
          </div>

          {/* Active Coordinate Details Drawer */}
          {activeResource && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">
                    {activeResource.category}
                  </span>
                  <h3 className="font-sans font-bold text-lg text-slate-900">
                    {activeResource.name}
                  </h3>
                </div>
                {activeResource.rating && (
                  <div className="flex items-center gap-1 bg-amber-50 border border-amber-100 p-1.5 rounded-lg text-amber-700 font-bold text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    {activeResource.rating}
                  </div>
                )}
              </div>

              {/* Grid lists */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5 border-t border-gray-50 pt-5 font-sans text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                    <Clock className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Opening Hours</p>
                    <p className="font-semibold text-slate-800 text-xs mt-0.5">{activeResource.hours || "Mon - Fri, 9 AM - 5 PM"}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                    <Globe className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Languages Supported</p>
                    <p className="font-semibold text-slate-800 text-xs mt-0.5">{activeResource.languages.join(", ")}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                    <Phone className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Phone Lines</p>
                    <a href={`tel:${activeResource.phone}`} className="font-semibold text-blue-600 text-xs mt-0.5 hover:underline block">{activeResource.phone}</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                    <Mail className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Official Email</p>
                    <a href={`mailto:${activeResource.email}`} className="font-semibold text-blue-600 text-xs mt-0.5 hover:underline block truncate max-w-[160px]">{activeResource.email}</a>
                  </div>
                </div>
              </div>

              {/* Direct advocacy citation note */}
              <div className="bg-slate-50 p-4 rounded-xl flex gap-3 text-xs leading-relaxed text-slate-600 border border-slate-100">
                <ShieldCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800">Pro-Bono Intake Referral Capabled:</span> Advocate Justice tenants receive fast-lane prioritization at this facility. You don't need a formal court order to request defensive intake. Mention code <strong className="text-blue-600">ADVOCATE-SF5</strong>.
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
