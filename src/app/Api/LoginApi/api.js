import Axios from "axios";
import { baseURL } from "../../../../config";
import { login } from "./constants";


// export const Login = async () => {
//     var url = baseURL + login;
//     const config = {
//         headers: {
//             'Content-Type': 'application/json'
//         }
//     }
//     try {
//         const res = await Axios.get(url, config);
//         return res;
//     } catch (e) {
//         throw e.response
//     }
// }

export const userLogin = async (body) => {
    var url = baseURL + login;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        }

    }
    try {
        const res = await Axios.post(url, body, config);
        return res;

    } catch (e) {
        throw e.response
    }
}