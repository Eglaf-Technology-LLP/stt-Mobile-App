import Axios from "axios";
import { baseURL } from "../../../../config";
import { ArticleProductCreate, DeletemyStuff, DeleteMywishlist, Getallmystuff, Getallwishlist, GetByID, GetGenericListing, UploadFiles, GetMystuffByID, UpdatemyMyWishList, CreateSegmentList, GetAllArticleSegmentList, DeleteUploadedFile, ComplaintChat, ScanImageUploadFile } from "./constants";

//My Wishlist screen

export const getallwishlist = async (userID, body, Token) => {
    var url = baseURL + Getallwishlist;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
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
export const deleteMywishlist = async (userID, PID, Token) => {
    var url = baseURL + DeleteMywishlist + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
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

export const myWishlistRemoved = async (userID, body, PID, Token) => {
    var url = baseURL + UpdatemyMyWishList + PID;

    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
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

export const getMystuffByID = async (userID, PID, Token) => {
    var url = baseURL + GetByID + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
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


//GenericListing

export const getGenericListing = async (userID, categoryName, Token) => {
    var url = baseURL + GetGenericListing + categoryName;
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
//ArticleProduct Create

export const articleProductcreate = async (body, userID, Token) => {
    var url = baseURL + ArticleProductCreate;
    console.log('urld.fdsjogm===>', url)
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
export const uploadFiles = async (body, userID, Token) => {
    // console.log("FileUploadBody===>",body)
    var url = baseURL + UploadFiles;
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
export const scanImageUploadFile = async (body, userID, Token) => {
    var url = baseURL + ScanImageUploadFile;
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
export const createSegmentList = async (body, userID, PID, Token) => {
    var url = baseURL + CreateSegmentList + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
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
export const getAllArticleSegmentList = async (userID, PID, Token) => {
    var url = baseURL + GetAllArticleSegmentList + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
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
export const deleteUploadedFile = async (userID, PID, Token) => {
    var url = baseURL + DeleteUploadedFile + PID;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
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
//Registration App


export const registrationapp = async (body, Token) => {
    var url = baseURL + RegistrationApp;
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


