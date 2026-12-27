import { useCallback } from 'react'
import axios from "axios"
import { useDispatch } from "react-redux"
import { setEducations} from "../src/redux/slices/userSlice.js"
const useFetchEducation = () => {
     //const token = localStorage.getItem("token");
     const serverUrl = import.meta.env.VITE_SERVER_URL;
     const dispatch = useDispatch();
     const userId = import.meta.env.VITE_USER_ID;
     const fetchEducation = useCallback(async ()=> {
        try {
            const response = await axios.get(
                `${serverUrl}/api/education/get-admin-educations/${userId}`,
                // {
                //     headers: {
                //         Authorization: `Bearer ${token}`,
                //     },
                // },
            );
            if (response?.data?.success) {
                //dispatch(setSkills(response?.data?.skills));
                dispatch(setEducations(response.data.educations));
                //console.log(response?.data?.skills);
            }
        } catch (error) {
            console.log(error, "error in FetchEducation");
        }
     }, [serverUrl, dispatch]);
     return fetchEducation;
};

export default useFetchEducation;