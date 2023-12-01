import Axios from 'axios';
import { baseURL } from '../../../../config';
import {
  CheckStorage,
  CheckArticleProductSavingCount,
  CheckAddEnabled,
  GetAllPackages,
  AddPackages,
  GetUserPackages,
  CancelUserPackages,
  GetAllPackageListWithActivePackage,
  AssignPackage
} from './constants';

export const addPackages = async (body, userID, Token) => {
  var url = baseURL + AddPackages;
  //   var url = 'https://a3e0-103-161-98-132.ngrok-free.app/' + AddPackages;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      userCompanyID: userID,
      Authorization: 'Bearer ' + Token,
    },
  };
  try {
    const res = await Axios.post(url, body, config);
    return res;
  } catch (e) {
    throw e.response;
  }
};
export const checkStorage = async (userID, fileSize, Token) => {
  var url = baseURL + CheckStorage + userID + '&UserFileSize=' + fileSize;
  console.log('StorageApiurl==>', url);
  const config = {
    headers: {
      'Content-Type': 'application/json',
      userCompanyID: userID,
      Authorization: 'Bearer ' + Token,
    },
  };
  try {
    const res = await Axios.get(url, config);
    return res;
  } catch (e) {
    throw e.response;
  }
};
export const getAllPackages = async (userID, Token) => {
  var url = baseURL + GetAllPackages;
  console.log('StorageApiurl==>', url);
  const config = {
    headers: {
      'Content-Type': 'application/json',
      userCompanyID: userID,
      Authorization: 'Bearer ' + Token,
    },
  };
  try {
    const res = await Axios.get(url, config);
    return res;
  } catch (e) {
    throw e.response;
  }
};

export const getAllPackageListWithActivePackage = async (userID, Token, ismonthly) => {
  var url = baseURL + GetAllPackageListWithActivePackage + ismonthly;
  console.log('StorageApiurl==>', url);
  const config = {
    headers: {
      'Content-Type': 'application/json',
      userCompanyID: userID,
      Authorization: 'Bearer ' + Token,
    },
  };
  try {
    const res = await Axios.get(url, config);
    return res;
  } catch (e) {
    throw e.response;
  }
};
export const checkArticleProductSavingCount = async (userID, Token) => {
  var url = baseURL + CheckArticleProductSavingCount + userID;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      userCompanyID: userID,
      Authorization: 'Bearer ' + Token,
    },
  };
  try {
    const res = await Axios.get(url, config);
    return res;
  } catch (e) {
    throw e.response;
  }
};
export const checkAddEnabled = async (userID, Token) => {
  var url = baseURL + CheckAddEnabled + userID;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      userCompanyID: userID,
      Authorization: 'Bearer ' + Token,
    },
  };
  try {
    const res = await Axios.get(url, config);
    return res;
  } catch (e) {
    throw e.response;
  }
};

export const getUserPackages = async (userID, Token) => {
  var url = baseURL + GetUserPackages;
  //   var url = 'https://a3e0-103-161-98-132.ngrok-free.app/' + GetUserPackages;
  console.log('StorageApiurl==>', url);
  const config = {
    headers: {
      'Content-Type': 'application/json',
      userCompanyID: userID,
      Authorization: 'Bearer ' + Token,
    },
  };
  try {
    const res = await Axios.get(url, config);
    return res;
  } catch (e) {
    throw e.response;
  }
};

export const userPackagescancel = async (userID, Token) => {
  var url = baseURL + CancelUserPackages + userID;
  // var url =
  //   'https://8f06-103-161-98-132.ngrok-free.app/' + CancelUserPackages + userID;
  console.log('StorageApiurl==>', url);
  const config = {
    headers: {
      'Content-Type': 'application/json',
      userCompanyID: userID,
      Authorization: 'Bearer ' + Token,
    },
  };
  try {
    const res = await Axios.get(url, config);
    return res;
  } catch (e) {
    throw e.response;
  }
};


export const GetWebViewurl = async (body) => {
  // var url = baseURL + AddPackages;
  var url = `https://29a5-2402-a00-404-2f26-f80f-e93b-57f6-8d50.ngrok-free.app/api/create-checkout-session/Create`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      // userCompanyID: userID,
      // Authorization: 'Bearer ' + Token,
    },
  };
  try {
    const res = await Axios.post(url, body, config);
    return res;
  } catch (e) {
    throw e.response;
  }
};

export const assignPackage = async (userID, Token, PaymentId) => {
  // var url = baseURL + AssignPackage + PaymentId;
  var url = 'https://c02a-2402-a00-404-2f26-6d52-fb90-2d38-a860.ngrok-free.app/' + AssignPackage + PaymentId;
  console.log('StorageApiurl==>', url);
  const config = {
    headers: {
      'Content-Type': 'application/json',
      userCompanyID: userID,
      Authorization: 'Bearer ' + Token,
    },
  };
  try {
    const res = await Axios.get(url, config);
    return res;
  } catch (e) {
    throw e.response;
  }
};