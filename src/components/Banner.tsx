import React from "react";

type BannerProps = {
  children: React.ReactNode;
};

const Banner: React.FC<BannerProps> = ({ children }) => {
  return (
    <div className="container my-3">
      <div className="p-4 rounded bg-light shadow-sm">
        {children}
      </div>
    </div>
  );
};

export default Banner;
