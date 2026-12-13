
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getInterventions, updateInterventionStatus } from "../services/api.js";

function MyMissionsPage() {
  const queryClient = useQueryClient();

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["my-missions"],
    queryFn: getInterventions,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) =>
      updateInterventionStatus(id, status),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["my-missions"],
      });
    },
  });

  const interventions = Array.isArray(data)
    ? data
    : data?.interventions || [];

  const currentMission = interventions.find(
    (mission) =>
      mission.status === "affectee" ||
      mission.status === "en_cours"
  );

  const history = interventions.filter(
    (mission) => mission.status === "terminee"
  );

  function handleStatusChange(id, status) {
    statusMutation.mutate({ id, status });
  }

  if (isLoading) {
    return <p>Loading your missions...</p>;
  }

  if (isError) {
    return (
      <p className="error-message">
        {error.response?.data?.message || "Failed to load missions"}
      </p>
    );
  }

  return (
    <div className="page-container">
      <h1>My Missions</h1>
      <p>Manage your current intervention and view your history.</p>

      {statusMutation.isError && (
        <p className="error-message">
          {statusMutation.error.response?.data?.message ||
            "Failed to update intervention status"}
        </p>
      )}

      {/* CURRENT MISSION */}
      <section>
        <h2>Current Intervention</h2>

        {currentMission ? (
          <div className="intervention-card">
            <h3>{currentMission.title}</h3>

            <p>{currentMission.description}</p>

            <p>
              <strong>Site:</strong>{" "}
              {currentMission.site?.name}
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {currentMission.site?.address}
            </p>

            <p>
              <strong>Sector:</strong>{" "}
              {currentMission.sector?.label}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {currentMission.status}
            </p>

            {currentMission.status === "affectee" && (
              <button
                onClick={() =>
                  handleStatusChange(
                    currentMission._id,
                    "en_cours"
                  )
                }
                disabled={statusMutation.isPending}
              >
                Start Intervention
              </button>
            )}

            {currentMission.status === "en_cours" && (
              <button
                onClick={() =>
                  handleStatusChange(
                    currentMission._id,
                    "terminee"
                  )
                }
                disabled={statusMutation.isPending}
              >
                Finish Intervention
              </button>
            )}

            {currentMission.history?.length > 0 && (
              <div>
                <h4>Status History</h4>

                {currentMission.history.map((item, index) => (
                  <p key={index}>
                    {item.status} —{" "}
                    {new Date(item.date).toLocaleString()}
                  </p>
                ))}
              </div>
            )}
          </div>
        ) : (
          <p>You don't have an active intervention.</p>
        )}
      </section>

      {/* MISSION HISTORY */}
      <section>
        <h2>Mission History</h2>

        {history.length === 0 ? (
          <p>You don't have completed missions yet.</p>
        ) : (
          <div className="interventions-list">
            {history.map((mission) => (
              <div
                key={mission._id}
                className="intervention-card"
              >
                <h3>{mission.title}</h3>

                <p>{mission.description}</p>

                <p>
                  <strong>Site:</strong>{" "}
                  {mission.site?.name}
                </p>

                <p>
                  <strong>Status:</strong> {mission.status}
                </p>

                <p>
                  <strong>Completed at:</strong>{" "}
                  {mission.closedAt
                    ? new Date(mission.closedAt).toLocaleString()
                    : "Not available"}
                </p>

                {mission.history?.length > 0 && (
                  <details>
                    <summary>View status history</summary>

                    {mission.history.map((item, index) => (
                      <p key={index}>
                        {item.status} —{" "}
                        {new Date(item.date).toLocaleString()}
                      </p>
                    ))}
                  </details>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default MyMissionsPage;
