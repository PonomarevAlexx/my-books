import $api from "@/http";
import type { AuthResponse } from "@/features/user/model/types";
import type { AxiosResponse } from "axios";

export async function login(email: string, password: string): Promise<AuthResponse> {
    return $api.post<AuthResponse>("/login", { email, password }).then((response) => response.data);
}

export async function registration(email: string, password: string, name: string): Promise<AuthResponse> {
    return $api.post<AuthResponse>("/registration", { email, password, name }).then((response) => response.data);
}

export async function logout(): Promise<AxiosResponse> {
    return $api.post("/logout");
}
