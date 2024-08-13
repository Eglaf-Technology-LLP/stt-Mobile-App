import Axios from "axios";
import { baseURL } from "../../../../config";
import { login, deleteuser ,GetDominUrl ,getIPConfigurationDetails} from "./constants";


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
    console.log('url====>', url)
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

export const auth0Token = async () => {
    let body = {
        client_id: 'VuRBjP2qYHS7IqLniGu8VEo9G4TUwkOe',
        client_secret: 'DcRs7qPkd1Uomsora03yfT0m_uwDCp8ok2AhUGYjbnl3n9BojxtBpk2CjH8baOIw',
        audience: 'https://stt-api-stage.eagletechsolutions.uk/weatherforecast',
        grant_type: 'client_credentials'
    }
    var url = "https://dev-f56x0-ac.us.auth0.com/oauth/token"
    const config = {
        headers: {
            'content-type': 'application/x-www-form-urlencoded',
        }
    }
    try {
        const res = await Axios.post(url, body, config);
        return res;

    } catch (e) {
        throw e.response
    }

    // var options = {
    //     method: 'POST',
    //     url: 'https://dev-f56x0-ac.us.auth0.com/oauth/token',
    //     headers: { 'content-type': 'application/x-www-form-urlencoded' },
    //     form:
    //     {
    //         client_id: 'VuRBjP2qYHS7IqLniGu8VEo9G4TUwkOe',
    //         client_secret: 'DcRs7qPkd1Uomsora03yfT0m_uwDCp8ok2AhUGYjbnl3n9BojxtBpk2CjH8baOIw',
    //         audience: 'https://stt-api-stage.eagletechsolutions.uk/weatherforecast',
    //         grant_type: 'client_credentials'
    //     }
    // };


    // Axios.request(options).then(function (response) {
    //     console.log(response.data);
    //     let res = response;
    //     return res
    // }).catch(function (error) {

    //     console.error(error);
    //     throw error.response

    // });
}
export const deleteUser = async (userID, Token) => {
    var url = baseURL + deleteuser + userID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
            Authorization: 'Bearer ' + Token,
        }

    }
    try {
        const res = await Axios.get(url, config);
        return res;

    } catch (e) {
        throw e.response
    }
}

export const getDominUrl = async () => {
    var url = baseURL + GetDominUrl ;
    const config = {
        headers: {
            'Content-Type': 'application/json',
        }
    }
    try {
        const res = await Axios.get(url, config);
        return res;
    } catch (e) {
        throw e.response
    }
}


export const GetIPConfigurationDetails = async (IPAddress) => {
    var url = baseURL + getIPConfigurationDetails + IPAddress;
    const config = {
        headers: {
            'Content-Type': 'application/json',
        }
    }
    try {
        const res = await Axios.get(url, config);
        return res;
    } catch (e) {
        throw e.response
    }
}