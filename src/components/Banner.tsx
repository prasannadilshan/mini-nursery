import React from "react";

interface BannerProps {
  children: React.ReactNode;
}

export default function Banner({ children }: BannerProps) {
  return (


    <div className="container mt-4">
      <div className="p-4 bg-light rounded shadow-sm">
        {children}
      </div>
    </div>
  );
}

