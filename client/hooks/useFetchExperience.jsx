import { useCallback } from 'react'
import axios from "axios"
import { useDispatch } from "react-redux"
import {setExperiences} from "../src/redux/slices/userSlice.js"
const useFetchExperience = () => {
     //const token = localStorage.getItem("token");
     const serverUrl = import.meta.env.VITE_SERVER_URL;
     const dispatch = useDispatch();
     const userId = import.meta.env.VITE_USER_ID;
     const fetchExperience = useCallback(async ()=> {
        try {
            const response = await axios.get(
                `${serverUrl}/api/experience/get-admin-experiences/${userId}`,
                // {
                //     headers: {
                //         Authorization: `Bearer ${token}`,
                //     },
                // },
            );
            if (response?.data?.success) {
                //dispatch(setSkills(response?.data?.skills));
                dispatch(setExperiences(response.data.experience));
                //console.log(response?.data?.skills);
            }
        } catch (error) {
            console.log(error, "error in FetchExperience");
        }
     }, [serverUrl,  dispatch]);
     return fetchExperience;
};

export default useFetchExperience;