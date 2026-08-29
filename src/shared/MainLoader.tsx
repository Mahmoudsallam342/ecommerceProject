import React from "react";

function MainLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-20 min-h-[300px] gap-4">
      <div className="custom-loader"></div>
      <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
        Loading...
      </p>
    </div>
  );
}

export default MainLoader;
