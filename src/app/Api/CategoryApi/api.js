import Axios from "axios";
import { baseURL } from "../../../../config";
import { CheckCategoryname, CreateCategory, DeleteallCategory, DeleteCategory, GetallCategory, GetallCategorywithsubCategory, UpdateCategory } from "./constants";


export const getallCategory = async (userID, Token) => {
    var url = baseURL + GetallCategory;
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
export const getallCategorywithsubCategory = async (userID, searchString, Token) => {
    var url = baseURL + GetallCategorywithsubCategory + searchString;
    console.log("Url =>", url)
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

export const deleteallCategory = async (userID, Token) => {
    var url = baseURL + DeleteallCategory + userID;
    console.log("Url =>", url)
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
export const createCategory = async (body , userID, Token) => {
    var url = baseURL + CreateCategory;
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
export const updateCategory = async (body , userID, CID,Token) => {
    var url = baseURL + UpdateCategory + CID ;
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
export const checktegory = async (userID, categoryName ,Token) => {
    var url = baseURL + CheckCategoryname + "" +"&categoryName=" + categoryName;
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

export const deleteCategory = async (userID, CID ,Token) => {
    var url = baseURL + DeleteCategory + CID;
    console.log("Url =>", url)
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