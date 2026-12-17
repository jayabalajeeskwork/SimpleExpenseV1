import API from "./axios";

// REGISTER
export const registerUser = (user) => {
    return API.post("/auth/register", user);
};

// LOGIN
export const loginUser = (user) => {
    return API.post("/auth/login", user);
};