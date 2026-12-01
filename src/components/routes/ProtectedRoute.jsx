import { Navigate } from "react-router-dom"
import { useUser } from "@clerk/react"
import Loading from "../Loading"

export default function ProtectedRoute({ children, allowedRole }) {
    const { isLoaded, isSignedIn, user } = useUser()

    if (!isLoaded) {
        return <Loading />
    }

    if (!isSignedIn) {
        return <Navigate to="/login" replace />
    }

    if (allowedRole && user?.publicMetadata?.role !== allowedRole) {
        return <Navigate to="/redirect" replace />
    }

    return children
}
