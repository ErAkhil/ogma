// import React from "react";
// import { Button, notification, Space } from "antd";
// const Notification = () => {
//   const [api, contextHolder] = notification.useNotification();
//   const openNotification = (placement) => {
//     api.info({
//       message: `Notification ${placement}`,
//       description:
//         "This is the content of the notification. This is the content of the notification. This is the content of the notification.",
//       placement,
//     });
//   };
//   return (
//     <>
//       {contextHolder}
//       <Button type="primary" onClick={() => openNotification("top")}>
//         top
//       </Button>
//     </>
//   );
// };
// export default Notification;

// contexts/NotificationContext.js
import React, { createContext, useContext } from "react";
import { notification } from "antd";

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [api, contextHolder] = notification.useNotification();

  const openNotification = (placement, message, description) => {
    api.info({
      message: message || `Notification ${placement}`,
      description: description || "This is the content of the notification.",
      placement,
    });
  };

  return (
    <NotificationContext.Provider value={openNotification}>
      {contextHolder}
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
