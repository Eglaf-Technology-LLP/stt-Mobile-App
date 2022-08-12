import Axios from "axios";
import { baseURL } from "../../../../config";
import { GetProfileDetails,UpdateProfileDetails,ChangePassword } from "./constants";
export const getUserDetail = async (userID, PID, Token) => {
    var url = baseURL + GetProfileDetails + PID;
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
export const updateUserDetails = async (userID,body,PID, Token) => {
    var url = baseURL + UpdateProfileDetails + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
        }
    }
    try {
        const res = await Axios.put(url,body,config);
        return res;
    } catch (e) {
        throw e.response
    }
}
export const changePassword = async (userID,body,PID, Token) => {
    var url = baseURL + ChangePassword + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
        }
    }
    try {
        const res = await Axios.put(url,body,config);
        return res;
    } catch (e) {
        throw e.response
    }
}