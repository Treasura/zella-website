"use client";

import React, { useRef } from "react";
import TawkMessengerReact from "@tawk.to/tawk-messenger-react";

const noop = () => {};

// React 19 ignores `defaultProps` on forwardRef components, and
// @tawk.to/tawk-messenger-react relies on them for its callbacks (it calls
// e.g. `props.onStatusChange()` unguarded). Pass every callback explicitly
// so Tawk events don't throw.
const callbackDefaults = {
  onLoad: noop,
  onStatusChange: noop,
  onBeforeLoad: noop,
  onChatMaximized: noop,
  onChatMinimized: noop,
  onChatHidden: noop,
  onChatStarted: noop,
  onChatEnded: noop,
  onPrechatSubmit: noop,
  onOfflineSubmit: noop,
  onChatMessageVisitor: noop,
  onChatMessageAgent: noop,
  onChatMessageSystem: noop,
  onAgentJoinChat: noop,
  onAgentLeaveChat: noop,
  onChatSatisfaction: noop,
  onVisitorNameChanged: noop,
  onFileUpload: noop,
  onTagsUpdated: noop,
  onUnreadCountChanged: noop,
};

const TawkToWidget = () => {
  const tawkMessengerRef = useRef(null);

  return (
    <TawkMessengerReact
      {...callbackDefaults}
      ref={tawkMessengerRef}
      propertyId={process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID}
      widgetId={process.env.NEXT_PUBLIC_TAWK_WIDGET_ID}
    />
  );
};

export default TawkToWidget;
