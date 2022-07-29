import Axios from "axios";
import { baseURL } from "../../../../config";
import {GetWalletProduct } from "./constants";

export const getWalletProductList = async (userID,Token) => {
    var url = baseURL + GetWalletProduct ;
    console.log("Url =>", url)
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