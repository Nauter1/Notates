import type { Badge, BadgeSummary, BadgeInput, UserBadge } from "../types/Badges"
import { apiFetch } from "@/api/client"
const API_URL = import.meta.env.VITE_BACKEND_URL

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(API_URL + endpoint, options)

    if (!response.ok) {
        throw new Error(
            `Request has failed, status: ${response.status}` 
        )
    }
    if (response.status === 204) {
        return undefined as T
    }
    return response.json() as Promise<T>
}

/* service */

export const badgesServices = {
    getAll(): Promise<BadgeSummary[]> {
       return request<BadgeSummary[]>("/badges") 
    },
    getById(id: string): Promise<Badge> {
       return request<Badge>(`/badges/${id}`) 
    },
    create(badge:BadgeInput): Promise<void> {
        return request<void>("/badges/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(badge)
        })
    },
    update(id: string, badge: BadgeInput): Promise<void> {
        return request<void>(`/badges/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(badge)
        })
    },
    delete(id: string): Promise<void> {
        return request<void>(`/badges/${id}`, {
            method: "DELETE",
        })
    },
    getByUser(userId: string): Promise<UserBadge[]> {
        return apiFetch<UserBadge[]>(`/users/${userId}/badges`)
    },
}