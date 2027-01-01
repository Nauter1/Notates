import { apiFetch } from "@/api/client"
import type {User, UserSummary, UserRegister } from "../types/User"

const API_URL = import.meta.env.VITE_BACKEND_URL

export const usersServices = {
    getAll(): Promise<UserSummary[]> {
        return apiFetch<UserSummary[]>("/users")
    },
    getById(id: string): Promise<User> {
        return apiFetch<User>(`/users/${id}`)
    },
    register(user:UserRegister): Promise<void> {
        console.log(user)
        return apiFetch<void>("/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        })
    },
    updateBio(id: string, bio: string): Promise<void> {
        return apiFetch<void>(`/users/${id}/bio`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Bio: bio })
        })
    },
    async updateAvatar(id: string, file: File): Promise<{ AvatarURL: string}> {
        const formData = new FormData()
        formData.append("avatar", file)
        const response = await fetch(`${API_URL}/users/${id}/avatar`, {
            method: "PUT",
            credentials: "include",
            body: formData
        })
        if (!response.ok) {
            throw new Error(`Upload failed, here why: ${response.status}`)
        }
        return response.json()
    },
}