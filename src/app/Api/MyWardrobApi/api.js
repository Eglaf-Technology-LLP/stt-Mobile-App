import Axios from "axios";
import { baseURL } from "../../../../config";
import { GetWalletProduct, DeleteWalletProduct, WalletProductdetails } from "./constants";

export const getWalletProductList = async (userID, Token) => {
    var url = baseURL + GetWalletProduct;
    console.log("Url =>", url)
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
export const deleteWalletProduct = async (userID, PID, Token) => {
    var url = baseURL + DeleteWalletProduct + PID;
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
// export const walletproductdetails = async (searchString, userID, PID, Token, SubCategoryIds) => {
//     console.log("SubCategoryIds",SubCategoryIds)
//     var url = baseURL + WalletProductdetails + PID + "&searchString=" + searchString;
//     console.log("Url =>", url)
//     // let SubcategoryId = JSON.stringify(SubCategoryIds)
//     const config = {
//         headers: {
//             'Content-Type': 'application/json; charset=utf-8',
//             'Accept': 'application/json',
//             'userCompanyID': userID,
//             'userCompanyID': userID,
//             Authorization: 'Bearer ' + Token,
//         }
//     }
//     try {
//         const res = await Axios.post(url, SubCategoryIds, config);
//         return res;
//     } catch (e) {
//         throw e.response
//     }
// }
export const walletproductdetails = async (userID, PID, Token) => {
    var url = baseURL + WalletProductdetails + PID
    console.log("Url =>", url)
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'userCompanyID': userID,
            Authorization: 'Bearer ' + Token,
        }
    }
    try {
        const res = await Axios.get(url,config);
        return res;
    } catch (e) {
        throw e.response
    }
}