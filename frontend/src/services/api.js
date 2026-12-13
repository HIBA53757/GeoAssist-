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
