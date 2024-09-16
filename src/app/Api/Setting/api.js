import Axios from "axios";
import { baseURL } from "../../../../config";
import { GetProfileDetails, UpdateProfileDetails, ChangePassword, UpdatePushNotification, UpdateIsScanURL,UpdateUponFistPage,UpdateUponScan ,GetCoustomerSetting,GetDataSequrity,GetAboutUs,ContactAndHelp} from "./constants";
export const getUserDetail = async (userID, PID, Token) => {
    var url = baseURL + GetProfileDetails + PID;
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
export const updateUserDetails = async (userID, body, PID, Token) => {
    var url = baseURL + UpdateProfileDetails + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
            Authorization: 'Bearer ' + Token,
        }
    }
    try {
        const res = await Axios.put(url, body, config);
        return res;
    } catch (e) {
        throw e.response
    }
}
export const changePassword = async (userID, body, PID, Token) => {
    var url = baseURL + ChangePassword + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
            Authorization: 'Bearer ' + Token,
        }
    }
    try {
        const res = await Axios.put(url, body, config);
        return res;
    } catch (e) {
        throw e.response
    }
}
export const updatePushNotification = async (userID,isPushNotification, Token) => {
   var url = baseURL + UpdatePushNotification + userID + '&isPushNotification=' + isPushNotification;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            // 'userCompanyID': userID,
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
export const updateIsScanURL = async (userID, isScanUrl, Token) => {
    var url = baseURL + UpdateIsScanURL + userID + '&isScanUrl=' + isScanUrl;
    console.log("updateIsScanURL=>",Token)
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
export const updateUponFistPage = async (userID, isTypeName, Token) => {
    var url = baseURL + UpdateUponFistPage + userID + '&typeName=' + isTypeName;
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
export const updateUponScan = async (userID, isTypeName, Token) => {
    var url = baseURL + UpdateUponScan + userID + '&typeName=' + isTypeName;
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
export const getCoustomerSetting = async (userID, Token) => {
    var url = baseURL + GetCoustomerSetting ;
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
export const getAboutUs = async (userID,systemName,Token) => {
    var url = baseURL + GetAboutUs + systemName ;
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
export const getDataSequrity = async (userID,systemName,Token) => {
    var url = baseURL + GetDataSequrity + systemName;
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
export const contactAndHelp = async (userID,body,Token)=>{
    var url = baseURL + ContactAndHelp ;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
            Authorization: 'Bearer ' + Token,
        }
    }
try {
    const res = await Axios.post(url,body,config);
    return res;
} catch (e) {
    throw e.response
}
}
