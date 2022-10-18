import Axios from "axios";
import { baseURL } from "../../../../config";
import { Createproductchat, Getallchatmessage, Getallproductbychat, Getroomid, DeleteChat,ClearChat } from "./constants";

export const createchat = async (userID, body, Token) => {
    var url = baseURL + Createproductchat;
    console.log("Url =>", url)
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
export const getallchatlist = async (userID, Token) => {
    var url = baseURL + Getallproductbychat;
    console.log("chatToken = ", Token)
    console.log("userid =>", userID)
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
    console.log("Url =>", url)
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

export const getroomid = async (FuserID, TuserID, targetId, targetType, roomId, Token) => {
    var url = baseURL + Getroomid + FuserID + "&toUserCompanyId=" + TuserID + "&targetId=" + targetId + "&targetType=" + targetType + "&roomId=" + roomId;
    console.log("userid =>", FuserID)
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': FuserID,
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

export const getallchatmessage = async (userID, roomid, Token) => {
    var url = baseURL + Getallchatmessage + roomid;
    console.log("chatToken = ", Token)
    console.log("userid =>", userID)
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
export const deleteChat = async (userID, PID, SID, Token) => {
    var url = baseURL + DeleteChat + PID + "&toUserCompanyId=" + SID;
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
export const clearChat = async (userID, PID, SID, Token) => {
    var url = baseURL + ClearChat + PID + "&toUserCompanyId=" + SID;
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
