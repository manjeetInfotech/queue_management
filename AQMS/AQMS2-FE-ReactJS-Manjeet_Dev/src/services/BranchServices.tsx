import axios from "axios";
import { jwtDecode } from "jwt-decode";


const BASE_URL = "http://62.171.153.83:8080/aqms-api";

const DUMMY_TOKEN = "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJpbmZvQHRlY2hzb2x1dGlvbnMyLmNvbSIsImp0aSI6IjUiLCJ1dWlkIjoiYzI2MTU3MGUtM2Y1ZS00M2FjLTlkOWMtYzY2NTY3NDE3NDIxIiwiaWQiOjUsInBob25lTm8iOiIrOTEtOTg3NjU0MzIxMCIsImVtYWlsIjoiaW5mb0B0ZWNoc29sdXRpb25zMi5jb20iLCJjb21wYW55TmFtZSI6IlRlY2ggU29sdXRpb25zIFB2dCBMdGQiLCJyb2xlIjpbeyJpZCI6MSwibmFtZSI6IlJPTEVfU1VQRVJBRE1JTiJ9XSwidXNlclR5cGUiOiJTVVBFUl9BRE1JTiIsInN0YXR1cyI6dHJ1ZSwiaWF0IjoxNzYzMDI2MTMwLCJleHAiOjM1NjMwMjYxMzAsImNvbXBhbnlJZCI6Nn0.FAeud6V-uv9pWC1RmviUSgypY8zqE7AqG02pdVqxhpLcofoTMwetaUC6jv5FbfN-EsTYey8tJYs3JyQnO5IsvQ";
  const decoded = jwtDecode(DUMMY_TOKEN);
  const companyId = (decoded as any).companyId;

// Get all branches with pagination and sorting
export const getFilteredBranches = async (params: {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDir?: string;
  name?: string;
  branchEmail?: string;
  companyName?: string;
  isActive?: boolean;
  address?: string;
}) => {
  const token = DUMMY_TOKEN;
  const { 
    pageNumber = 0, 
    pageSize = 10, 
    sortBy = "id", 
    sortDir = "asc",
    name,
    branchEmail,
    companyName,
    isActive,
    address
  } = params;
  
  // Build params object, only include defined values
  const queryParams: any = {
    pageNumber,
    pageSize,
    sortBy,
    sortDir,
  };

  if (name) queryParams.name = name;
  if (branchEmail) queryParams.branchEmail = branchEmail;
  if (companyName) queryParams.companyName = companyName;
  if (isActive !== undefined) queryParams.isActive = isActive;
  if (address) queryParams.address = address;
  
  const response = await axios.get(
    `${BASE_URL}/branches/filtered-branches`,
    {
      params: queryParams,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );
  console.log("Filtered Branches Response"+JSON.stringify(response.data));
  return response.data;
};

export const getAllBranches = async () => {
  const token = DUMMY_TOKEN;
  const response = await axios.get(`${BASE_URL}/branches`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getBranchesByOrganizationId = async (id: number) => {
  const token = DUMMY_TOKEN;
  const response = await axios.get(`${BASE_URL}/branches/organization/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};


export const getBranchById = async (id: number) => {
  const token = DUMMY_TOKEN;
  const response = await axios.get(`${BASE_URL}/branches/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  response.data.branchManagerUuid='5';
  response.data.branchEmail='manjeet.goyallove@gmail.com';

  console.log("Branch Response"+JSON.stringify(response.data));
  return response.data;
};

export const addBranch = async (data: any) => {

  const token = DUMMY_TOKEN;
 
  console.log("Data"+data);
  data.countryId=101;
  data.stateId=22;
  data.cityId=131562;
  data.companyId=companyId;
  
  const response = await axios.post(`${BASE_URL}/branches`, data, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const updateBranch = async (id: number, data: any) => {
  data.countryId=101;
  data.stateId=22;
  data.cityId=131562;
  data.companyId=companyId;
  const token = DUMMY_TOKEN;
  console.log("Data"+data);
  const response = await axios.put(`${BASE_URL}/branches/${id}`, data, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  console.log("Branch Response"+JSON.stringify(response.data));
  return response.data;
};

export const deleteBranch = async (id: number) => {
  const token = DUMMY_TOKEN;
  const response = await axios.delete(`${BASE_URL}/branches/${id}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  console.log("Branch Response"+JSON.stringify(response.data));
  return response.data;
};              


export const getUsersByCompanyId = async () => {
  const token = DUMMY_TOKEN;
  const response = await axios.get(`${BASE_URL}/user/company/${companyId}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
