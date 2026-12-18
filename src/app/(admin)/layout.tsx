// "use client";

// import AuthProvider from "@/context/authProvider";
// import AppHeader from "@/layout/AppHeader";
// import AppSidebar from "@/layout/AppSidebar";
// import MobileBottomNav from "@/layout/Mobilebottomnav";
// import Backdrop from "@/layout/Backdrop";
// import ReduxProvider from "@/redux/provider";
// import React from "react";
// import { Suspense } from "react";

// export default function AdminLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="min-h-screen bg-gray-950">
//       <Backdrop />
// <Suspense fallback={null}>
//   <AppHeader />
// </Suspense>
// <AppSidebar/>
//       <div className="lg:ml-[260px]">
//         <div className="min-h-[calc(100vh-40px)] rounded-r-[10px] bg-gray-50 dark:bg-gray-900 pb-20 lg:pb-0">
//           <ReduxProvider>
//             <AuthProvider>
//               <div className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
//                 {children}
//               </div>
//             </AuthProvider>
//           </ReduxProvider>
//         </div>
//       </div>

//       <MobileBottomNav />
//     </div>
//   );
// }
"use client";

import AuthProvider from "@/context/authProvider";
import AppHeader from "@/layout/AppHeader";
import AppSidebar from "@/layout/AppSidebar";
import MobileBottomNav from "@/layout/Mobilebottomnav";
import Backdrop from "@/layout/Backdrop";
import ReduxProvider from "@/redux/provider";
import React, { Suspense } from "react";
import { PageHeaderProvider } from "@/context/PageHeaderContext";
import PageHeaderSlot from "@/layout/PageHeaderSlot";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-950">
      <Backdrop />
      <Suspense fallback={null}>
        <AppHeader />
      </Suspense>
      <AppSidebar />
      <div className="lg:ml-[260px]">
        <div className="min-h-[calc(100vh-40px)] rounded-r-[10px] bg-gray-50 dark:bg-gray-900 pb-20 lg:pb-0">
          <ReduxProvider>
            <AuthProvider>
              <PageHeaderProvider>
                <PageHeaderSlot />
                <div className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
                  {children}
                </div>
              </PageHeaderProvider>
            </AuthProvider>
          </ReduxProvider>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
}