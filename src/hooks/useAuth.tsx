import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from 'react-cookie';
import { InvalidTokenError, jwtDecode } from "jwt-decode";
import { DecodedToken } from "../types/auth.types";


const useAuth = () => {

    const [cookies] = useCookies();
    const token: string = cookies.token;
    const [userName, setUserName] = useState<string>("");
    const navigate = useNavigate();

    const [decodedToken, setDecodedToken] = useState<DecodedToken | null>(null);
    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }
        try {
            setDecodedToken(jwtDecode<DecodedToken>(token));
            // console.log("Decoded Token:", decodedToken);
            setUserName(decodedToken?.name.split(" ")[0] || "");

            // Redirect if token is expired
            if (decodedToken?.exp && decodedToken?.exp * 1000 < Date.now()) {
                // console.log("Token expired!");
                navigate("/login");
            }
        } catch (error) {
            // console.error("Invalid Token:", error);
            navigate("/login");
        }
    }, [token, navigate]); // Runs when token changes

    return decodedToken;
};

export default useAuth;
