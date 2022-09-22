import Axios from "axios";
import { baseURL } from "../../../../config";
import { CreateReminder, GetAllProductList, GetAllReminderList, DeleteReminder, UpdateReminder ,GetAlermDetails,GetReminderTypeList,GetProductListByCategory} from "./constants";

export const createReminder = async (body, userID, Token) => {
    var url = baseURL + CreateReminder;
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
export const getProductList = async (userID, Token) => {
    var url = baseURL + GetAllProductList;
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
export const getallmyReminder = async (body, userID, Token, selectedCategoryList) => {
    console.log("selectedCategoryList", selectedCategoryList)
    var url = baseURL + GetAllReminderList + body;
    console.log("url", url)
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID, 
            Authorization: 'Bearer ' + Token,
        }
    }
    try {
        const res = await Axios.post(url, selectedCategoryList, config);
        return res;
    } catch (e) {
        throw e.response
    }
}
export const deletereminder = async (userID, PID, Token) => {
    var url = baseURL + DeleteReminder + PID;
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
export const updateReminder = async (body, userID, PID, Token) => {
    var url = baseURL + UpdateReminder + PID;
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
export const getAlermDetails = async (userID,PID, Token) => {
    var url = baseURL + GetAlermDetails + PID;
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
export const getRemindertupeList = async (Token) => {
    var url = baseURL + GetReminderTypeList + 'RepeatOptionType';
    const config = {
        headers: {
            'Content-Type': 'application/json',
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
export const getProductListByCategory = async (userID,PID,Token) => {
    var url = baseURL + GetProductListByCategory + PID;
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
