import { useCallback } from 'react'
import axios from "axios"
import { useDispatch } from "react-redux"
import { setServices } from '../src/redux/slices/userSlice.js';
const useFetchServices = () => {
     //const token = localStorage.getItem("token");
     const serverUrl = import.meta.env.VITE_SERVER_URL;
     const dispatch = useDispatch();
     const userId = import.meta.env.VITE_USER_ID;
     const fetchServices = useCallback(async ()=> {
        try {
            const response = await axios.get(
                `${serverUrl}/api/service/get-admin-services/${userId}`,
                // {
                //     headers: {
                //         Authorization: `Bearer ${token}`,
                //     },
                // },
            );
            if (response?.data?.success) {
                //dispatch(setSkills(response?.data?.skills));
                dispatch(setServices(response.data.services));
                //console.log(response?.data?.services);
            }
        } catch (error) {
            console.log(error, "error in useFetchServices");
        }
     }, [serverUrl, dispatch]);
     return fetchServices;
};

export default useFetchServices;