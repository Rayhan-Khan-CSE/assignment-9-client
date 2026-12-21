
"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    ArrowLeft,
    ClipboardList,
    LayoutDashboard,
    LogOut,
    Pizza,
    ReceiptText,
    UserRound,
    Users,
    UtensilsCrossed,
} from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar";
const navigationByRole = {
    customer: {
        label: "Customer Dashboard",
        items: [
            { title: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
            { title: "My Orders", href: "/dashboard/customer/orders", icon: ReceiptText },
            { title: "Profile Settings", href: "/dashboard/customer/profile", icon: UserRound },
        ],
    },
    vendor: {
        label: "Vendor Dashboard",
        items: [
            { title: "Overview", href: "/dashboard/vendor", icon: LayoutDashboard },
            { title: "My Menu Items", href: "/dashboard/vendor/menu", icon: UtensilsCrossed },
            { title: "Add Menu Item", href: "/dashboard/vendor/menu/add", icon: Pizza },
            { title: "Customer Orders", href: "/dashboard/vendor/orders", icon: ClipboardList },
            { title: "Subscription", href: "/dashboard/vendor/subscription", icon: ReceiptText },
            { title: "Profile Settings", href: "/dashboard/vendor/profile", icon: UserRound },
        ],
    },
    admin: {
        label: "Admin Dashboard",
        items: [
            { title: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
            { title: "Manage Users", href: "/dashboard/admin/users", icon: Users },
            { title: "Manage Menu Items", href: "/dashboard/admin/menu", icon: UtensilsCrossed },
            { title: "Transactions", href: "/dashboard/admin/transactions", icon: ReceiptText },
        ],
    },
};
function isActive(pathname, href) {
    return pathname === href;
}
function NavSection({ label, items, pathname }) {
    return (
        <SidebarGroup>
            <SidebarGroupLabel>{label}</SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                    {items.map((item) => {
                        const Icon = item.icon;
                        return (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton
                                    isActive={isActive(pathname, item.href)}
                                    tooltip={item.title}
                                    className="min-w-0"
                                    render={<Link href={item.href} />}
                                >
                                    <Icon className="shrink-0" />
                                    <span className="truncate">{item.title}</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        );
                    })}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    );
}
const DashboardSidebar = () => {
    const pathname = usePathname();
    const router = useRouter();
    const { data: session } = authClient.useSession();
    const [signingOut, setSigningOut] = useState(false);
    const user = session?.user;
    const role = navigationByRole[user?.role] ? user.role : "customer";
    const roleNavigation = navigationByRole[role];
    const handleSignOut = async () => {
        if (signingOut) return;
        try {
            setSigningOut(true);
            await authClient.signOut();
            toast.success("Signed out successfully!");
            router.push("/");
            router.refresh();
        } catch (error) {
            console.error("Logout error:", error);
            toast.error("Logout failed! Please try again.");
        } finally {
            setSigningOut(false);
        }
    };
    return (
        <Sidebar
            collapsible="none"
            className="sticky top-0 h-svh min-w-0 bg-[#FFF9F2]"
        >
            <SidebarHeader className="border-b border-sidebar-border">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            className="min-w-0"
                            render={<Link href="/" />}
                        >
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#C62828] text-white">
                                <Pizza className="size-5" />
                            </div>
                            <div className="grid min-w-0 flex-1 text-left leading-tight">
                                <span className="truncate text-base font-extrabold text-[#8B1E1E]">
                                    Pizza<span className="text-[#F07818]">Hub</span>
                                </span>
                                <span className="truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                                    Dashboard
                                </span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent className="min-w-0 overflow-y-auto">
                <NavSection
                    label={roleNavigation.label}
                    items={roleNavigation.items}
                    pathname={pathname}
                />
            </SidebarContent>
            <SidebarFooter className="min-w-0 border-t border-sidebar-border">
                {user && (
                    <div className="flex min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 group-data-[collapsible=icon]:hidden">
                        <Avatar className="size-8 shrink-0">
                            {user.image && (
                                <AvatarImage
                                    src={user.image}
                                    alt={user.name || "User"}
                                />
                            )}
                            <AvatarFallback className="bg-[#FCE9DC] font-bold text-[#C62828]">
                                {user.name?.charAt(0)?.toUpperCase() || "P"}
                            </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">
                                {user.name || "PizzaHub User"}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                                {user.email}
                            </p>
                        </div>
                        <Badge
                            variant="secondary"
                            className="shrink-0 capitalize"
                        >
                            {role}
                        </Badge>
                    </div>
                )}
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            tooltip="Back to storefront"
                            className="min-w-0"
                            render={<Link href="/" />}
                        >
                            <ArrowLeft className="shrink-0" />
                            <span className="truncate">Back to storefront</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    {user && (
                        <SidebarMenuItem>
                            <SidebarMenuButton
                                tooltip="Sign out"
                                onClick={handleSignOut}
                                disabled={signingOut}
                                className="min-w-0"
                            >
                                <LogOut className="shrink-0" />
                                <span className="truncate">
                                    {signingOut ? "Signing out..." : "Sign out"}
                                </span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    )}
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
};
export default DashboardSidebar;
