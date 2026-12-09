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