import DashboardSidebar from "@/components/dashboard/shared/DashboardSidebar";

import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";

const DashboardLayout = ({ children }) => {
    return (
        <SidebarProvider>
            <DashboardSidebar />

            <SidebarInset className="min-w-0 bg-[#FFF9F2]">

                <main className="min-w-0 flex-1 p-4 md:p-6">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
};

export default DashboardLayout;