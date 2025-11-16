
import axios from "axios";

const BASE_URL = "http://62.171.153.83:8080/aqms-api";

const DUMMY_TOKEN ="eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJpbmZvQHRlY2hzb2x1dGlvbnMyLmNvbSIsImp0aSI6IjUiLCJ1dWlkIjoiYzI2MTU3MGUtM2Y1ZS00M2FjLTlkOWMtYzY2NTY3NDE3NDIxIiwiaWQiOjUsInBob25lTm8iOiIrOTEtOTg3NjU0MzIxMCIsImVtYWlsIjoiaW5mb0B0ZWNoc29sdXRpb25zMi5jb20iLCJjb21wYW55TmFtZSI6IlRlY2ggU29sdXRpb25zIFB2dCBMdGQiLCJyb2xlIjpbeyJpZCI6MSwibmFtZSI6IlJPTEVfU1VQRVJBRE1JTiJ9XSwidXNlclR5cGUiOiJTVVBFUl9BRE1JTiIsInN0YXR1cyI6dHJ1ZSwiaWF0IjoxNzYyOTMxNTk0LCJleHAiOjM1NjI5MzE1OTQsImNvbXBhbnlJZCI6Nn0.Kyxg9QupljTBO-wn3gGfZctg3sz2fif6Lt1Xmwgd8-Ho8tLnaeJXfQ_WtVAXdUYJBoekDPWTzNtzfupvvEjKeg";



export const getAllOrganizations = async () => {
  const token = DUMMY_TOKEN;
  const response = await axios.get(`${BASE_URL}/company`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};


export const getAllOrganizationsByCompanyNameAndType = async (params: {
  companyName?: string;
  timezoneId?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDir?: string;
}) => {
  const token = DUMMY_TOKEN;
  const {
    companyName = "",
    timezoneId = "Asia/Kolkata",
    pageNumber = 0,
    pageSize = 10,
    sortBy = "id",
    sortDir = "asc",
  } = params;

  const queryParams: any = {
    timezoneId,
    pageNumber,
    pageSize,
    sortBy,
    sortDir,
  };

  if (companyName) {
    queryParams.companyName = companyName;
  }

  const response = await axios.get(`${BASE_URL}/company/companyName`, {
    params: queryParams,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getAllOrganizationsByDateRange = async (params: {
  fromDate?: string;
  toDate?: string;
  timezoneId?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDir?: string;
}) => {
  const token = DUMMY_TOKEN;
  const {
    fromDate,
    toDate,
    timezoneId = "Asia/Kolkata",
    pageNumber = 0,
    pageSize = 10,
    sortBy = "id",
    sortDir = "asc",
  } = params;

  const queryParams: any = {
    timezoneId,
    pageNumber,
    pageSize,
    sortBy,
    sortDir,
  };

  if (fromDate) {
    queryParams.fromDate = fromDate;
  }

  if (toDate) {
    queryParams.toDate = toDate;
  }

  const response = await axios.get(`${BASE_URL}/company/date`, {
    params: queryParams,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

debugger;
export const getOrganizationById = async (id: number) => {
  const token = DUMMY_TOKEN;
  const response = await axios.get(`${BASE_URL}/company/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};


export const getIndustries = async () => {
  const token = DUMMY_TOKEN;
  const response = await axios.get(`${BASE_URL}/company/industry-type`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getSubscriptionPlans = async () => {
  const token = DUMMY_TOKEN;
  const response = await axios.get(`${BASE_URL}/subscription`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};


export const addOrganization = async (data: any) => {
  const token = DUMMY_TOKEN;

  // 🧠 Map frontend data -> backend expected DTO
  const payload = {
  
    // company details
    industry: data.industry,
    companyEmail: data.email,
    companyPhoneNo: data.contact?.replace(/\D/g, "").slice(-10) || "",
    companyName: data.companyName,
    companyLogo: "default-logo.png", // temporary placeholder
    // personal details
    contactName: data.fullname,
    contactNo: data.contact?.replace(/\D/g, "").slice(-10) || "",
    contactDesignation: data.contactDesignation, // hardcoded placeholder (add input later if needed)
    contactEmail: data.personEmail,
    password: data.password?.trim(),
    // address details
    countryId: 101,
    stateId: 22,
    cityId: 131562,
    zipCode: "110059",
    address: data.address,
    planName: data.planName || null,
    subPlanType: data.subPlanType || null,
    transactionId: null,
    payerName: data.fullname || "",
    paymentMethod: data.paymentMethod || null,
    paymentStatus: data.paymentStatus || null,
    paymentDate: null,
    nextPaymentDate: null,
    notes: data.notes || "",
    termCondition: true,
  };

  console.log("🚀 Final Payload being sent to backend:", payload);

  // ✅ Send the correctly formatted payload to backend
  const response = await axios.post(`${BASE_URL}/auth/signup/company`, payload, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};


export const updateOrganization = async (id: number, data: any) => {
  const token = DUMMY_TOKEN;
  const response = await axios.put(`${BASE_URL}/company/${id}`, data, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};


export const deleteOrganization = async (id: number) => {
  const token = DUMMY_TOKEN;
  const response = await axios.delete(`${BASE_URL}/company/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
export const createPayPalPayment = async (paymentData: any) => {
    const token = DUMMY_TOKEN;

  const response = await axios.post(`${BASE_URL}/payment/create-payment`, paymentData, {

    
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data;
};
