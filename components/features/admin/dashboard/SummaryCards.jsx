import {
    Users,
    UserCheck,
    Wallet,
    ClipboardCheck,
} from "lucide-react";

const summaryItems = [
    {
        title: "Total Members",
        value: "250",
        description: "Registered members",
        icon: Users,
    },
    {
        title: "Active Members",
        value: "180",
        description: "Currently active",
        icon: UserCheck,
    },
    {
        title: "Total Payments",
        value: "45",
        description: "Today's check-ins",
        icon: ClipboardCheck,
    },
];

function SummaryCards() {
  return (
    <div className="grid grid-sols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summaryItems.map((item) => {
            const Icon = item.icon;

            return (
                <div
                  key={item.title}
                  className="rounded-xl bg-white p-5 shadow-sm"
                >
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">{item.title}</p>
                        <Icon size={22} className="text-gray-500" />
                    </div>

                    <h2 className="mt-4 text-2xl font-bold text-gray-800">
                        {item.value}
                    </h2>

                    <p className="mt-1 text-sm text-gray-400">
                        {item.description}
                    </p>
                </div>
            );
        })}      
    </div>
  );
}

export default SummaryCards;
