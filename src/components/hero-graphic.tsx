
"use client";

import { Truck, Satellite, Package, MapPin } from "lucide-react";

export function HeroGraphic() {
  return (
    <div className="relative h-96 md:h-full flex items-center justify-center">
      <div className="relative w-80 h-80 lg:w-96 lg:h-96">
        {/* Outer rotating circle */}
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary/50 border-r-primary/80 animate-spin"
          style={{ animationDuration: "20s" }}
        ></div>
        {/* Middle rotating circle */}
        <div
          className="absolute inset-8 rounded-full border-2 border-transparent border-b-primary/60 border-l-primary/40 animate-spin"
          style={{
            animationDuration: "15s",
            animationDirection: "reverse",
          }}
        ></div>
        {/* Inner rotating circle */}
        <div
          className="absolute inset-16 rounded-full border border-transparent border-t-primary/30 border-r-primary/20 animate-spin opacity-50"
          style={{ animationDuration: "10s" }}
        ></div>
        
        {/* Floating icons */}
        <div className="absolute w-12 h-12 bg-card rounded-full top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce shadow-lg flex items-center justify-center">
            <Satellite className="w-6 h-6 text-primary" />
        </div>
        <div
          className="absolute w-12 h-12 bg-card rounded-full bottom-0 right-4 -translate-y-4 animate-bounce shadow-lg flex items-center justify-center"
          style={{ animationDelay: "0.5s" }}
        >
            <Package className="w-6 h-6 text-primary" />
        </div>
        <div
          className="absolute w-12 h-12 bg-card rounded-full top-1/2 -translate-y-1/2 -right-6 animate-bounce shadow-lg flex items-center justify-center"
          style={{ animationDelay: "0.2s" }}
        >
            <MapPin className="w-6 h-6 text-primary" />
        </div>

        {/* Center content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-gradient-to-br from-primary/80 via-primary to-orange-400 rounded-full w-48 h-48 lg:w-56 lg:h-56 flex items-center justify-center shadow-2xl shadow-primary/40 animate-pulse">
            <Truck className="w-24 h-24 lg:w-28 lg:h-28 text-primary-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}
