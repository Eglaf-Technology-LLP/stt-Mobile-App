import Axios from "axios";
import { baseURL } from "../../../../config";
import { Createproductchat, Getallchatmessage, Getallproductbychat, Getroomid, DeleteChat, ClearChat, IsReadMessege, IsReadMessegeCount } from "./constants";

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

export const getroomid = async (FuserID, TuserID, targetId, targetType, roomId, Token, mapId) => {
    var url = baseURL + Getroomid + FuserID + "&toUserCompanyId=" + TuserID + "&targetId=" + targetId + "&targetType=" + targetType + "&roomId=" + roomId + "&qrCodeId=" + mapId;
    console.log("userid =>", url)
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
    // console.log("chatToken = ", Token)
    // console.log("userid =>", userID)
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
export const deleteChat = async (userID, roomID, Token) => {
    var url = baseURL + DeleteChat + roomID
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
export const clearChat = async (userID, roomID, Token) => {
    var url = baseURL + ClearChat + roomID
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
export const isReadMessege = async (userID, roomid, Token) => {
    var url = baseURL + IsReadMessege + roomid;
    // console.log("chatTokenUrl = ", url)
    // console.log("chatTokenRoomid = ", roomid)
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
export const isReadMessegeCount = async (userID, Token) => {
    var url = baseURL + IsReadMessegeCount;
    // console.log("chatTokenUrl = ", url)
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