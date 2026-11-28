import { Users, CreditCard, Clock } from "lucide-react";
export const getDashboardCards = (stats) => {
    const income = stats?.monthlyIncome || 0;
    const dueFees = stats?.dueFees || 0;
    return [
        {
            label: "Total students",
            value: stats?.totalStudents || 0,
            icon: Users,
            accentBar: "bg-blue-500",
            iconBg: "bg-blue-50 text-blue-600",
            link: "/students",
        },
        {
            label: "Monthly income",
            value: `৳${income.toLocaleString()}`,
            icon: CreditCard,
            accentBar: "bg-indigo-500",
            iconBg: "bg-indigo-50 text-indigo-600",
            link: "/fees",
        },
        {
            label: "Due fees",
            value: `৳${dueFees.toLocaleString()}`,
            icon: Clock,
            accentBar: "bg-amber-500",
            iconBg: "bg-amber-50 text-amber-600",
            link: "/fees",
        },
    ];
};
