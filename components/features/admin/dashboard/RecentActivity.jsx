import {
    UserPlus,
    CreditCard,
    ClipboardCheck,
    Settings
} from "lucide-react";

const activities = [
    {
        id: 1,
        title: "New member registered",
        description: "Kasun Perera joined GYMONE",
        time: "10 minutes ago",
        icon: UserPlus,
    },
    {
        id: 2,
        title: "Payment received",
        description: "Membership payment received",
        time: "30 minutes ago",
        icon: CreditCard,
    },
    {
        id: 3,
        title: "Member checked in",
        description: "Nimal Silva checked in",
        time: "1 hour ago",
        icon: ClipboardCheck,
    },
    {
        id: 4,
        title: "Plan updated",
        description: "Membership plan was updated",
        time: "2hours ago",
        icon: Settings,
    },
];

function RecentActivity() {
  return (
    <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-lg font-semibold text-gray-800">
            Recent Activity
        </h2>

        <div className="space-y-5">
            {activities.map((activity) => {
                const Icon = activity.icon;

                return (
                    <div key={activity.id} className="flex items-start gap-4">
                        <div className="rounded-lg bg-blue-50 p-3">
                            <Icon size={20} className="text-blue-600" />
                        </div>

                        <div className="flex-1">
                            <h3 className="text-sm font-medium text-gray-800">
                                {activity.title}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                {activity.description}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                {activity.time}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>

    </section>
  );
}

export default RecentActivity;
