"use client";

import React, { useEffect, useRef } from "react";
import TawkMessengerReact from "@tawk.to/tawk-messenger-react";

const TawkToWidget = () => {
  const tawkMessengerRef = useRef();

  const onLoad = () => {
    //console.log('onload works')
  };

  const handleMinimize = () => {
    //tawkMessengerRef.current.minimize();
  };

  return (
    <TawkMessengerReact
      ref={tawkMessengerRef}
      propertyId={process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID}
      widgetId={process.env.NEXT_PUBLIC_TAWK_WIDGET_ID}
      onLoad={onLoad}
    />
  );
};

export default TawkToWidget;
