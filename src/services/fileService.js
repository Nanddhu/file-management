import axios from "axios";
const API_URL = "https://localhost:7268/api/files";
export const uploadFile=(file)=>{
    const formData=new formData();
    formData.append("file", file);

    return axios.post(`$(API_URL)/upload`,formData);
};