import Axios from "axios";
import { baseURL } from "../../../../config";
import { GetallCategory } from "./constants";


export const getallCategory = async (userID, Token) => {
    var url = baseURL + GetallCategory;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
        }
    }
    try {
        const res = await Axios.get(url, config);
        return res;
    } catch (e) {
        throw e.response
    }
}

// export const Create = async (body) => {
//     var url = baseURL + eventaddandupdate;

//     const config = {
//         headers: {
//             'Content-Type': 'application/json'

//         }


//     }
//     try {
//         const res = await Axios.post(url, body, config);
//         debugger
//         return res;

//     } catch (e) {
//         debugger;
//         throw e.response
//     }
// }