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
                <header className="flex h-16 shrink-0 items-center gap-3 border-b border-[#F0DDCD] bg-white px-4">
                    <SidebarTrigger />

                    <div className="h-5 w-px bg-[#EAD7C7]" />

                    <h1 className="font-bold text-[#8B1E1E]">
                        Vendor Dashboard
                    </h1>
                </header>

                <main className="min-w-0 flex-1 p-4 md:p-6">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
};

export default DashboardLayout;