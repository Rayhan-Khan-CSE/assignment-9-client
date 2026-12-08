
import DashboardSidebar from "@/components/dashboard/shared/DashboardSidebar";
import {
    SidebarInset,
    SidebarProvider,
} from "@/components/ui/sidebar";
const DashboardLayout = ({ children }) => {
    return (
        <SidebarProvider>
            <DashboardSidebar />

            <SidebarInset className="min-w-0">
                <main className="min-w-0 flex-1 p-4 md:p-6">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
};
export default DashboardLayout;
