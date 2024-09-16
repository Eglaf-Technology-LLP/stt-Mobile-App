import Axios from "axios";
import { baseURL } from "../../../../config";
import { CreateQrCodeScanHistory, GetallQrCodeScanHistory, GetByIDQrCodeScanHistory,
     GetProductarticleCombination, GetQrcodestring, UpdateQrCodeScanHistory,
      UpdateQrCodeScanHistoryHistoryName, UpdateQrCodeScanHistoryIsWishList, DeleteQrCodeScanHistory, 
      AdminQrCodeHistory, GetShorturlDetails } from "./constants";

export const createQrCodeScanhistory = async (userID, body, Token) => {
    var url = baseURL + CreateQrCodeScanHistory;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
            Authorization: 'Bearer ' + Token,
        }
    }
    try {
        const res = await Axios.post(url, body, config);
        return res;
    } catch (e) {
        throw e.response
    }
}
export const getallQrCodeScanhistory = async (userID, Token) => {
    var url = baseURL + GetallQrCodeScanHistory;
    console.log("Pravenn url=>", url)
    console.log("Pravenn url=>", userID)
    console.log("Pravenn url=>", Token)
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
export const updateQrCodeScanhistory = async (userID, body, SID, Token) => {
    var url = baseURL + UpdateQrCodeScanHistory + SID;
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

export const getByIDQrCodeScanhistory = async (userID, SID, Token) => {
    var url = baseURL + GetByIDQrCodeScanHistory + SID;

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

export const updateQrCodeScanHistoryIsWishList = async (userID, SID, isMywishlist, Token) => {
    var url = baseURL + UpdateQrCodeScanHistoryIsWishList + SID + "&isMywishlist=" + isMywishlist;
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
export const updateQrCodeScanHistoryhistoryName = async (userID, SID, historyName, Token) => {
    var url = baseURL + UpdateQrCodeScanHistoryHistoryName + SID + "&historyName=" + historyName;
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

export const getQrcodestring = async (targetId, Token) => {
    var url = baseURL + GetQrcodestring + targetId;
    console.log("targetId , ", targetId)
    console.log("Token , ", Token)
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

export const getshorturldetails = async (targetId) => {
    var url = baseURL + GetShorturlDetails + targetId;
   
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

export const getProductarticleCombination = async (targetId, Token) => {
    var url = baseURL + GetProductarticleCombination + targetId;
    console.log("targetId , ", targetId)
    console.log("Token , ", Token)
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
export const deleteQrCodeScanHistory = async (userID, PID, Token) => {
    var url = baseURL + DeleteQrCodeScanHistory + PID;
    console.log("Token , ", url)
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
export const adminQrCodeHistory = async (userID, body, Token) => {
    var url = baseURL + AdminQrCodeHistory;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
            Authorization: 'Bearer ' + Token,
        }
    }
    try {
        const res = await Axios.post(url, body, config);
        return res;
    } catch (e) {
        throw e.response
    }
}