import Axios from "axios";
import { baseURL } from "../../../../config";
import { DeletemyStuff, Getallmystuff, GetMystuffByID, UpdatemyMyWishList, UpdateMyStuffById } from "./constants";


export const getallmystuff = async (body, userID, Token, selectedCategoryList) => {
    console.log("selectedCategoryList", selectedCategoryList)

    var url = baseURL + Getallmystuff + body;
    console.log("url", url)
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
        }
    }
    try {
        const res = await Axios.post(url, selectedCategoryList, config);
        return res;
    } catch (e) {
        throw e.response
    }
}
export const deletemystuff = async (userID, PID, Token) => {
    var url = baseURL + DeletemyStuff + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
        }
    }
    try {
        const res = await Axios.delete(url, config);
        return res;
    } catch (e) {
        throw e.response
    }
}

export const updatemyMyWishList = async (userID, body, PID, Token) => {
    var url = baseURL + UpdatemyMyWishList + PID;

    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
        }
    }
    try {
        const res = await Axios.put(url, body, config);
        return res;

    } catch (e) {
        throw e.response
    }
}

export const getMystuffByID = async (userID, PID, Token) => {
    var url = baseURL + GetMystuffByID + PID;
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
//     var url = baseURL + "";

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
export const updateMyStuff = async (userID, body, PID, Token) => {
    var url = baseURL + UpdateMyStuffById + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
        }
    }
    try {
        const res = await Axios.put(url, body, config);
        return res;

    } catch (e) {
        throw e.response
    }
}
