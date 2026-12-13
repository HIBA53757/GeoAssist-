
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMe, updateMyAvailability } from "../services/api.js";

function TechnicianAvailabilityPage() {
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
  });

  const mutation = useMutation({
    mutationFn: updateMyAvailability,

    onSuccess: async (response) => {
      queryClient.setQueryData(["me"], (oldUser) => ({
        ...oldUser,
        availability: response.availability,
      }));

      await queryClient.invalidateQueries({
        queryKey: ["me"],
      });
    },
  });

  function handleToggle() {
    mutation.mutate(!user.availability);
  }

  if (isLoading) return <p>Loading...</p>;

  if (isError || !user) {
    return <p className="error-message">Failed to load availability.</p>;
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>My Availability</h1>
          <p>Manage your availability status.</p>
        </div>
      </div>

      <div className="form-card">
        <h3>Current Status</h3>

        <p>{user.availability ? "Available" : "Unavailable"}</p>

        <button
          type="button"
          onClick={handleToggle}
          disabled={mutation.isPending}
        >
          {mutation.isPending
            ? "Updating..."
            : user.availability
              ? "Set as Unavailable"
              : "Set as Available"}
        </button>

        {mutation.isError && (
          <p className="error-message">
            {mutation.error.response?.data?.message ||
              "Failed to update availability."}
          </p>
        )}

        {mutation.isSuccess && (
          <p className="success-message">
            Availability updated successfully.
          </p>
        )}
      </div>
    </div>
  );
}

export default TechnicianAvailabilityPage;
