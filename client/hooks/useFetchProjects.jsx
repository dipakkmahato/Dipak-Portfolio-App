import { useCallback } from 'react'
import axios from "axios"
import { useDispatch } from "react-redux"
import { setProjects } from '../src/redux/slices/userSlice.js';
const useFetchProjects = () => {
     //const token = localStorage.getItem("token");
     const serverUrl = import.meta.env.VITE_SERVER_URL;
     const dispatch = useDispatch();
     const userId = import.meta.env.VITE_USER_ID;
     const fetchProjects = useCallback(async ()=> {
        try {
            const response = await axios.get(
                `${serverUrl}/api/project/get-admin-projects/${userId}`,
                // {
                //     headers: {
                //         Authorization: `Bearer ${token}`,
                //     },
                // },
            );
            if (response?.data?.success) {
                //dispatch(setSkills(response?.data?.projects));
                dispatch(setProjects(response.data.projects));
                //console.log(response?.data?.projects);
            }
        } catch (error) {
            console.log(error, "error in useFetchProjects");
        }
     }, [serverUrl, dispatch]);
     return fetchProjects;
};

export default useFetchProjects;