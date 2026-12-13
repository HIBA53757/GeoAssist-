import instance from "./instance.js";

export async function loginUser(email,password){
    const response = await instance.post("/auth/login",{
        email:email,
        password:password
    })
    return response.data
}
export async function getMe(){
    const response = await instance.get("auth/me");
    return response.data
}
export async function getSites() {
  const response = await instance.get("/sites");
  return response.data;
}
export async function getActiveSectors() {
  const response = await instance.get("/secteurs", {
    params: {
      active: true
    }
  });

  return response.data;
}
export async function createSite(siteData) {
  const response = await instance.post("/sites", siteData);
  return response.data;
}
export async function getInterventions() {
  const response = await instance.get("/intervention");
  return response.data;
}
export async function getInterventionById(id) {
  const response = await instance.get(`/intervention/${id}`);
  return response.data;
}
export async function createIntervention(interventionData) {
  const response = await instance.post("/intervention", interventionData);
  return response.data;
}
export async function updateMyPosition(location) {
  const response = await instance.patch("/technicien/me/position", {
    location
  });

  return response.data;
}
export async function updateMyAvailability(availability) {
  const response = await instance.patch(
    "/technicien/me/disponibilite",
    { availability }
  );

  return response.data;
}
export async function getNearbyInterventions(radius) {
  const response = await instance.get("/intervention/proches", {
    params: {
      radius,
    },
  });

  return response.data;
}
export async function updateInterventionStatus(id, status) {
  const response = await instance.patch(
    `/intervention/${id}/status`,
    { status }
  );

  return response.data;
}
export async function claimIntervention(id, radius) {
  const response = await instance.patch(
    `/intervention/${id}/prise-en-charge`,
    {},
    {
      params: { radius },
    }
  );
  return response.data;
}