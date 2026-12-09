"use client";
function formatDate(timestamp) {
  if (!timestamp?.toDate) {
    return "N/A";
  }

  return timestamp.toDate().toLocaleDateString("en-GB");
}

function getStatus(membership) {
  if (membership.status === "expired") {
    return "expired";
  }

  if (!membership.endDate?.toDate) {
    return "expired";
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const endDate = membership.endDate.toDate();
  endDate.setHours(0, 0, 0, 0);

  return endDate < today ? "expired" : "active";
}
function MembershipHistoryModal({
  member,
  history,
  isLoading,
  error,
  onClose,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-3xl rounded-xl bg-white p-6 shadow-xl">
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Membership History
            </h2>

            <p className="text-sm text-gray-500">{member?.memberName}</p>

            <p className="text-sm text-gray-500">{member?.memberEmail}</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg px-3 py-2 text-gray-600 hover:bg-gray-100"
          >
            Close
          </button>
        </div>

        {/* Loading */}
        {isLoading && (
          <p className="py-8 text-center text-gray-500">
            Loading membership history...
          </p>
        )}

        {/* Error */}
        {!isLoading && error && (
          <p className="py-4 text-center text-red-600">{error}</p>
        )}

        {/* History Records */}
        {!isLoading && !error && (
          <div className="max-h-[60vh] space-y-4 overflow-y-auto">
            {history.length === 0 ? (
              <p className="py-8 text-center text-gray-500">
                No membership history found.
              </p>
            ) : (
              history.map((membership) => {
                const status = getStatus(membership);

                return (
                  <div
                    key={membership.id}
                    className="rounded-lg border border-gray-200 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-gray-800">
                        {membership.planName}
                      </h3>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                      <div>
                        <p className="text-gray-500">Price</p>
                        <p className="font-medium text-gray-800">
                          Rs. {Number(membership.price).toLocaleString("en-LK")}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-500">Start Date</p>
                        <p className="font-medium text-gray-800">
                          {formatDate(membership.startDate)}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-500">End Date</p>
                        <p className="font-medium text-gray-800">
                          {formatDate(membership.endDate)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default MembershipHistoryModal;
