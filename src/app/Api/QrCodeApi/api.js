import Axios from "axios";
import { baseURL } from "../../../../config";
import { GetallQrCodeType, GetallWifiType, GetMyQrcode, GetQrcodestring, QrCodeDelete, QrCodeTypesave, QrCodeTypesavUpdate, UpdateQrcodestring ,CreateQrcodestring, UpdateQrCodeScanHistoryIsSavedToSTTWallet} from "./constants";


export const getMyQrcode = async (userID, Token, SortColumn, SortColumnType, CurrentPageNo, PageSize, QrCodeName, CategoryId, OwnerName, subcategoryId) => {
    var url = baseURL + GetMyQrcode + SortColumn + "&AscDesc=" + SortColumnType + "&PageNo=" + CurrentPageNo + "&PageSize=" + PageSize + "&qrCodeName=" + QrCodeName + "&categoryId=" + CategoryId + "&ownername=" + OwnerName + "&subcategoryId=" + subcategoryId;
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

export const getallQrCodeType = async (userID, Token) => {
    var url = baseURL + GetallQrCodeType;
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

export const qrcodeTypesave = async (body, userID, Token) => {
    var url = baseURL + QrCodeTypesave;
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

export const updateqrcodeTypestring = async (body, userID, PID, Token) => {
    var url = baseURL + UpdateQrcodestring + PID;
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
export const creatercodeTypestring = async (body, userID,Token) => {
    var url = baseURL + CreateQrcodestring;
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
export const getQrcodestrings = async (userID, PID, Token) => {
    var url = baseURL + GetQrcodestring + PID;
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

export const updateqrcodescanhistoryissavedtoSTTwallet = async (userID, SID, isSavedToSTTWallet ,Token) => {
    var url = baseURL + UpdateQrCodeScanHistoryIsSavedToSTTWallet + SID +"&isSavedToSTTWallet="+isSavedToSTTWallet;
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

export const getallWifiType = async (Token) => {
    var url = baseURL + GetallWifiType;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            //'userCompanyID': userID,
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

export const deleteQrcode = async (userID, PID, Token) => {
    var url = baseURL + QrCodeDelete + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
            Authorization: 'Bearer ' + Token,
        }
    }
    try {
        const res = await Axios.delete(url, config);
        return res;
    } catch (e) {
        throw e.response
    }
}

export const qrcodeTypeUpdate = async (body, userID, PID, Token,) => {
    var url = baseURL + QrCodeTypesavUpdate + PID;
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