import { useCookies } from "react-cookie";

export function getCookie(){
    const [cookies] = useCookies();
    const token: string = cookies.token;
    return token;
}